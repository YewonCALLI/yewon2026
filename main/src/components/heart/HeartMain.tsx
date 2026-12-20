'use client'

// Ported from the 2026 main page of the previous site (ywwebsite/next/src/app/2026/page.tsx).

import { useRef, Suspense, useMemo, useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls, Line, Billboard, Html, useTexture } from '@react-three/drei'
import { EffectComposer, Pixelation } from '@react-three/postprocessing'
import * as THREE from 'three'
import type { Project } from '@/app/works/projectlist'
import { heartProjects } from './heartProjects'
import { HeartProjectList, HeartProjectListMobile } from './HeartProjectList'

const MOBILE_SCENE_OFFSET_X = 150
const MOBILE_SCENE_OFFSET_Y = 80
const ZOOM_DISTANCE = 0.2
const MOBILE_ZOOM_DISTANCE = 0.25
const OVERVIEW_TARGET: [number, number, number] = [-3, 3, 0]
const OVERVIEW_POSITION: [number, number, number] = [-5, 4, 9]

interface SelectedProjectState {
  project: Project
  index: number
  targetPosition: THREE.Vector3
}

// ──────────────────────────────────────────────
// 선으로 그린 하트 — Taubin의 하트 곡면 식으로 직접 생성
//   (x² + 9/4·y² + z² − 1)³ − x²z³ − 9/80·y²z³ = 0
//   https://www.mathematische-basteleien.de/heart.htm
// 식의 z가 위, y가 두께 방향. 원점에서 사방으로 쏜 광선이 곡면과 만나는 점을
// 이분법으로 찾아, 그 점들을 위도·경도 방향의 선으로 이어 그림.
// ──────────────────────────────────────────────
const LINE_COLOR = '#ff2d2d'
const MARKER_COLOR = '#ff2d2d'
// 격자점(위도선·경도선 교차점) 표시 — 작품 점보다 작게
const GRID_POINT_COLOR = '#ff2d2d'
const GRID_POINT_SIZE = 0.1
// 격자점 움직임: 전체가 숨 쉬듯 커졌다 작아지고, 일부(BOB_RATIO)는 위아래로 흔들림
const GRID_POINT_PULSE = 0.025
const BOB_RATIO = 0.5
const BOB_AMOUNT = 0.05
// 하트를 감싸는 선 개수 (위도 고리 HEART_LAT−1개, 경도 곡선 HEART_LON개)
const HEART_LAT = 20
const HEART_LON = 25
// 선 하나를 몇 점으로 나눠 그릴지: 클수록 곡선이 매끈
const LINE_SAMPLES = 10
// 식의 하트(높이 약 2.24)를 씬 크기에 맞춤. 바닥 끝이 y=0에 오도록 올림
const HEART_SCALE = 3.0

function heartField(x: number, y: number, z: number) {
  const a = x * x + 2.25 * y * y + 1.2 * z * z - 0.8
  const z3 = z * z * z
  return a * a * a - 1.5 * x * x * z3 - (9 / 80) * y * y * z3
}

// 원점(하트 내부)에서 dir 방향으로 나가며 곡면을 처음 벗어나는 거리
function heartRadius(dx: number, dy: number, dz: number) {
  const step = 0.02
  let r = step
  while (r < 3 && heartField(r * dx, r * dy, r * dz) <= 0) r += step
  let lo = r - step
  let hi = r
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    if (heartField(mid * dx, mid * dy, mid * dz) > 0) hi = mid
    else lo = mid
  }
  return hi
}

// 식 좌표 → 씬 좌표 (식의 z가 위 → 씬의 y)
function toScene(x: number, y: number, z: number) {
  return new THREE.Vector3(x * HEART_SCALE, (z + 1) * HEART_SCALE, y * HEART_SCALE)
}

function heartPoint(theta: number, phi: number) {
  const dx = Math.sin(theta) * Math.cos(phi)
  const dy = Math.sin(theta) * Math.sin(phi)
  const dz = Math.cos(theta)
  const r = heartRadius(dx, dy, dz)
  return { x: r * dx, y: r * dy, z: r * dz }
}

// 위도선(가로 고리)과 경도선(세로 곡선)을 곡면 위에 촘촘히 찍어 선으로 이음
// 지금은 선을 그리지 않음. 다시 그리려면 FormulaHeart에서 이 지오메트리로 <lineSegments>를 렌더
function buildHeartWireframe() {
  const positions: number[] = []
  const pushSegment = (a: THREE.Vector3, b: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z)
  }

  // 위도선: 극(위 오목점, 아래 끝)은 한 점이라 제외
  for (let i = 1; i < HEART_LAT; i++) {
    const theta = (Math.PI * i) / HEART_LAT
    let prev: THREE.Vector3 | null = null
    let first: THREE.Vector3 | null = null
    for (let k = 0; k < LINE_SAMPLES; k++) {
      const p = heartPoint(theta, (2 * Math.PI * k) / LINE_SAMPLES)
      const v = toScene(p.x, p.y, p.z)
      if (prev) pushSegment(prev, v)
      else first = v
      prev = v
    }
    if (prev && first) pushSegment(prev, first)
  }

  // 경도선: 위 오목점에서 아래 끝까지
  for (let j = 0; j < HEART_LON; j++) {
    const phi = (2 * Math.PI * j) / HEART_LON
    let prev: THREE.Vector3 | null = null
    for (let k = 0; k <= LINE_SAMPLES; k++) {
      const p = heartPoint((Math.PI * k) / LINE_SAMPLES, phi)
      const v = toScene(p.x, p.y, p.z)
      if (prev) pushSegment(prev, v)
      prev = v
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  return geometry
}

// 하트의 모든 격자점: 위도 고리와 경도선이 만나는 점 + 위 오목점·아래 끝 두 극점
function buildGridPoints() {
  const arr: number[] = []
  for (let i = 0; i <= HEART_LAT; i++) {
    // 극(i = 0, HEART_LAT)은 모든 경도선이 한 점에서 만나므로 한 번만 찍음
    const lonCount = i === 0 || i === HEART_LAT ? 1 : HEART_LON
    for (let j = 0; j < lonCount; j++) {
      const p = heartPoint((Math.PI * i) / HEART_LAT, (2 * Math.PI * j) / HEART_LON)
      const v = toScene(p.x, p.y, p.z)
      arr.push(v.x, v.y, v.z)
    }
  }
  return new Float32Array(arr)
}

// 작품 점: 피보나치 나선으로 방향을 고르게 흩뿌린 뒤, 가장 가까운 선 교차점에 놓음.
// 아래 뾰족한 끝과 위 오목한 곳은 피해서, 하트 몸통에 고루 앉도록 함.
function buildMarkers(count: number) {
  const markers: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  const used = new Set<string>()
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const cosTheta = 0.8 - 1.45 * t // 위쪽 오목점 근처(1)와 아래 끝(-1)은 제외
    // 나선으로 고른 방향을 가장 가까운 위도선·경도선 교차점으로 맞춰, 점이 하트 선 위에 오게 함
    const lat = Math.min(HEART_LAT - 1, Math.max(1, Math.round((Math.acos(cosTheta) / Math.PI) * HEART_LAT)))
    let lon = Math.round(((i * golden) / (2 * Math.PI)) * HEART_LON) % HEART_LON
    // 두 작품이 같은 교차점에 겹치면 옆 경도선으로 비켜 놓음
    while (used.has(`${lat}:${lon}`)) lon = (lon + 1) % HEART_LON
    used.add(`${lat}:${lon}`)
    const p = heartPoint((Math.PI * lat) / HEART_LAT, (2 * Math.PI * lon) / HEART_LON)
    markers.push(toScene(p.x, p.y, p.z))
  }
  return markers
}

function FormulaHeart({
  projectCount,
  onPositionsReady,
  hiddenPointIndex,
}: {
  projectCount: number
  onPositionsReady: (positions: THREE.Vector3[]) => void
  hiddenPointIndex: number | null
}) {
  const markersRef = useRef<THREE.Points>(null)
  const gridRef = useRef<THREE.Points>(null)
  const reportedRef = useRef(false)

  const gridPoints = useMemo(() => buildGridPoints(), [])
  // 원래 위치는 따로 보관하고, 렌더용 배열을 매 프레임 갱신
  const gridRender = useMemo(() => new Float32Array(gridPoints), [gridPoints])
  const markers = useMemo(() => buildMarkers(projectCount), [projectCount])
  // 위아래로 흔들릴 격자점. 작품이 놓인 격자점은 제외해서, 작품 자리는 크기만 변하고 제자리에 있게 함
  const bobIndices = useMemo(() => {
    const isMarker = (i: number) =>
      markers.some(
        (m) =>
          Math.abs(m.x - gridPoints[i * 3]) < 1e-4 &&
          Math.abs(m.y - gridPoints[i * 3 + 1]) < 1e-4 &&
          Math.abs(m.z - gridPoints[i * 3 + 2]) < 1e-4,
      )
    const picked: number[] = []
    for (let i = 0; i < gridPoints.length / 3; i++) {
      if (!isMarker(i) && Math.random() < BOB_RATIO) picked.push(i)
    }
    return picked
  }, [gridPoints, markers])
  const markerPositions = useMemo(() => {
    const arr = new Float32Array(markers.length * 3)
    markers.forEach((p, i) => arr.set([p.x, p.y, p.z], i * 3))
    return arr
  }, [markers])

  useEffect(() => {
    if (reportedRef.current || markers.length === 0) return
    reportedRef.current = true
    onPositionsReady(markers.map((p) => p.clone()))
  }, [markers, onPositionsReady])

  useFrame(({ clock }) => {
    const wave = Math.sin(clock.elapsedTime * 2)

    const grid = gridRef.current
    if (grid) {
      bobIndices.forEach((i) => {
        gridRender[i * 3 + 1] = gridPoints[i * 3 + 1] + wave * BOB_AMOUNT
      })
      grid.geometry.attributes.position.needsUpdate = true
      ;(grid.material as THREE.PointsMaterial).size = GRID_POINT_SIZE + wave * GRID_POINT_PULSE
    }

    const points = markersRef.current
    if (!points) return
    const arr = points.geometry.attributes.position.array as Float32Array
    markers.forEach((p, i) => {
      // 선택된 작품의 점은 썸네일이 대신 떠 있으므로 숨김
      if (i === hiddenPointIndex) arr.set([9999, 9999, 9999], i * 3)
      else arr.set([p.x, p.y, p.z], i * 3)
    })
    points.geometry.attributes.position.needsUpdate = true
    const material = points.material as THREE.PointsMaterial
    material.size = 0.14 + wave * 0.03
  })

  return (
    <group>
      <points ref={gridRef}>
        <bufferGeometry>
          <bufferAttribute attach='attributes-position' args={[gridRender, 3]} />
        </bufferGeometry>
        <pointsMaterial color={GRID_POINT_COLOR} size={GRID_POINT_SIZE} />
      </points>
      <points ref={markersRef}>
        <bufferGeometry>
          <bufferAttribute attach='attributes-position' args={[markerPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={MARKER_COLOR} size={0.14} />
      </points>
    </group>
  )
}

function CameraAnimator({
  target,
  controlsRef,
  zoomDistance,
  lookOffsetX,
}: {
  target: THREE.Vector3 | null
  controlsRef: React.RefObject<any>
  zoomDistance: number
  lookOffsetX: number
}) {
  const { camera } = useThree()
  const animating = useRef(false)
  const startPos = useRef(new THREE.Vector3())
  const startTarget = useRef(new THREE.Vector3())
  const endPos = useRef(new THREE.Vector3())
  const endTarget = useRef(new THREE.Vector3())
  const progress = useRef(0)
  const prevTarget = useRef<THREE.Vector3 | null>(null)

  useEffect(() => {
    if (target === prevTarget.current) return
    prevTarget.current = target

    startPos.current.copy(camera.position)
    if (controlsRef.current) {
      startTarget.current.copy(controlsRef.current.target)
    }

    if (target) {
      endTarget.current.set(target.x + lookOffsetX, target.y, target.z)
      endPos.current.set(target.x, target.y, target.z + zoomDistance)
    } else {
      // 선택 해제 → 원래 카메라 지점으로 복귀
      endTarget.current.set(...OVERVIEW_TARGET)
      endPos.current.set(...OVERVIEW_POSITION)
    }

    progress.current = 0
    animating.current = true
  }, [target, camera, controlsRef, zoomDistance, lookOffsetX])

  useFrame((_, delta) => {
    if (!animating.current) return

    progress.current = Math.min(progress.current + delta * 1.2, 1)
    const t = 1 - Math.pow(1 - progress.current, 3)

    camera.position.lerpVectors(startPos.current, endPos.current, t)

    if (controlsRef.current) {
      const newTarget = new THREE.Vector3().lerpVectors(startTarget.current, endTarget.current, t)
      controlsRef.current.target.copy(newTarget)
      controlsRef.current.update()
    }

    if (progress.current >= 1) {
      animating.current = false
    }
  })

  return null
}

// ──────────────────────────────────────────────
// Billboard Thumbnail (3D scene 내부 렌더링 → Pixelation 적용됨)
// ──────────────────────────────────────────────
function ProjectThumbnailBillboard({
  project,
  position,
  onNavigate,
}: {
  project: Project
  position: THREE.Vector3
  onNavigate: (project: Project) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const hintRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const texture = useTexture(project.cover)

  const cardWidth = 0.1
  const imageHeight = 0.1

  // crop the image around its center to the card's aspect (object-fit: cover) instead of squashing it
  useEffect(() => {
    const { width, height } = texture.image as { width: number; height: number }
    const ratio = width / height / (cardWidth / imageHeight)
    if (ratio > 1) {
      texture.repeat.set(1 / ratio, 1)
      texture.offset.set((1 - 1 / ratio) / 2, 0)
    } else {
      texture.repeat.set(1, ratio)
      texture.offset.set(0, (1 - ratio) / 2)
    }
  }, [texture])

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  // 카메라가 썸네일 위치로 이동하는 애니메이션이 끝난 뒤에 안내 문구를 노출
  useEffect(() => {
    setShowHint(false)
    const timer = setTimeout(() => setShowHint(true), 900)
    return () => clearTimeout(timer)
  }, [project])

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 2) * 0.2
      meshRef.current.scale.set(s, s, 1)
    }
    if (hintRef.current) {
      hintRef.current.position.y = -imageHeight / 2 - 0.018 + Math.sin(clock.elapsedTime * 2.5) * 0.003
    }
  })

  return (
    <group position={[position.x, position.y, position.z]}>
      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        <group
          onClick={(e) => {
            e.stopPropagation()
            onNavigate(project)
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
        >
          <mesh ref={meshRef} position={[0, 0, 0.01]}>
            <planeGeometry args={[cardWidth, imageHeight]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
        </group>

        {showHint && (
          <group ref={hintRef} position={[0, -imageHeight / 2 - 0.38, 0.02]}>
            <Html center style={{ pointerEvents: 'none' }}>
              <div className='whitespace-nowrap border-b bg-white px-2 py-1 text-[16px] text-black'>
                Click thumbnail to view project
              </div>
            </Html>
          </group>
        )}
      </Billboard>
    </group>
  )
}

// ──────────────────────────────────────────────
// 그리드 라인
// ──────────────────────────────────────────────
function GridLines() {
  const size = 20
  const divisions = 20
  const step = size / divisions
  const halfSize = size / 2
  const gridColor = '#2eff2e'
  const axisColor = '#000000'
  const floorY = -size / 5
  const wallBaseY = -size / 5
  const backZ = -halfSize
  const sideX = halfSize

  const lines = useMemo(() => {
    const result: { points: [number, number, number][]; color: string; lineWidth: number }[] = []

    for (let i = 0; i <= divisions; i++) {
      const pos = -halfSize + i * step
      result.push({
        points: [
          [-halfSize, floorY, pos],
          [halfSize, floorY, pos],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
      result.push({
        points: [
          [pos, floorY, -halfSize],
          [pos, floorY, halfSize],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
    }
    for (let i = 0; i <= divisions; i++) {
      const posX = -halfSize + i * step
      const posY = i * step
      result.push({
        points: [
          [-halfSize, wallBaseY + posY, backZ],
          [halfSize, wallBaseY + posY, backZ],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
      result.push({
        points: [
          [posX, wallBaseY, backZ],
          [posX, wallBaseY + size, backZ],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
    }
    for (let i = 0; i <= divisions; i++) {
      const posZ = -halfSize + i * step
      const posY = i * step
      result.push({
        points: [
          [sideX, wallBaseY + posY, -halfSize],
          [sideX, wallBaseY + posY, halfSize],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
      result.push({
        points: [
          [sideX, wallBaseY, posZ],
          [sideX, wallBaseY + size, posZ],
        ],
        color: gridColor,
        lineWidth: 1.5,
      })
    }

    result.push({
      points: [
        [-10, -4, -10],
        [-10, 16, -10],
      ],
      color: axisColor,
      lineWidth: 3,
    })
    result.push({
      points: [
        [-10, -4, -10],
        [-10, -4, 10],
      ],
      color: axisColor,
      lineWidth: 3,
    })
    for (let i = 0; i <= 20; i++) {
      result.push({
        points: [
          [-9.5, -4 + i, -10],
          [-10.5, -4 + i, -10],
        ],
        color: axisColor,
        lineWidth: 2,
      })
    }
    for (let i = 0; i <= 20; i++) {
      result.push({
        points: [
          [-10.5, -4, -10 + i],
          [-9.5, -4, -10 + i],
        ],
        color: axisColor,
        lineWidth: 2,
      })
    }

    return result
  }, [backZ, floorY, halfSize, sideX, step, wallBaseY])

  return (
    <>
      {lines.map((line, i) => (
        <Line key={i} points={line.points} color={line.color} lineWidth={line.lineWidth} />
      ))}
    </>
  )
}

// ──────────────────────────────────────────────
// 좌표 이미지
// ──────────────────────────────────────────────
function CoordinateImages() {
  const texture1 = useLoader(THREE.TextureLoader, '/models/coordinate2.png')
  const texture2 = useLoader(THREE.TextureLoader, '/models/coordinate1.png')

  return (
    <>
      <mesh position={[2, -3, -10.5]}>
        <planeGeometry args={[8, 4]} />
        <meshBasicMaterial map={texture1} transparent opacity={0.9} />
      </mesh>
      <mesh position={[-11.5, -3, -4]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[8, 4]} />
        <meshBasicMaterial map={texture2} transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
}

function MobileViewOffset({ offsetX, offsetY }: { offsetX: number; offsetY: number }) {
  const { camera, size } = useThree()
  const current = useRef({ x: offsetX, y: offsetY })

  useFrame((_, delta) => {
    const cam = camera as THREE.PerspectiveCamera
    const k = 1 - Math.exp(-delta * 4)
    current.current.x += (offsetX - current.current.x) * k
    current.current.y += (offsetY - current.current.y) * k
    const { x, y } = current.current
    if (Math.abs(x) > 0.01 || Math.abs(y) > 0.01) {
      cam.setViewOffset(size.width, size.height, x, y, size.width, size.height)
    } else if (cam.view?.enabled) {
      cam.clearViewOffset()
    }
  })

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    return () => cam.clearViewOffset()
  }, [camera])

  return null
}

// ──────────────────────────────────────────────
// 메인 씬
// ──────────────────────────────────────────────
function Scene({
  selectedProject,
  particlePositions,
  onPositionsReady,
  controlsRef,
  onNavigate,
  sceneOffsetX,
  sceneOffsetY,
  zoomDistance,
  lookOffsetX,
}: {
  selectedProject: SelectedProjectState | null
  particlePositions: THREE.Vector3[]
  onPositionsReady: (positions: THREE.Vector3[]) => void
  controlsRef: React.RefObject<any>
  onNavigate: (project: Project) => void
  sceneOffsetX: number
  sceneOffsetY: number
  zoomDistance: number
  lookOffsetX: number
}) {
  const cameraTarget = selectedProject?.targetPosition ?? null

  const hiddenPointIndex = useMemo(() => {
    if (!selectedProject || particlePositions.length === 0) return null
    return selectedProject.index % particlePositions.length
  }, [selectedProject, particlePositions])

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        target={OVERVIEW_TARGET}
        enableDamping
        dampingFactor={0.05}
        minDistance={0.2}
        maxDistance={15}
      />

      <GridLines />

      <Suspense fallback={null}>
        <FormulaHeart
          projectCount={heartProjects.length}
          onPositionsReady={onPositionsReady}
          hiddenPointIndex={hiddenPointIndex}
        />
        {/* <CoordinateImages /> */}
      </Suspense>

      <CameraAnimator
        target={cameraTarget}
        controlsRef={controlsRef}
        zoomDistance={zoomDistance}
        lookOffsetX={lookOffsetX}
      />

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectThumbnailBillboard
            project={selectedProject.project}
            position={selectedProject.targetPosition}
            onNavigate={onNavigate}
          />
        </Suspense>
      )}

      <MobileViewOffset offsetX={sceneOffsetX} offsetY={sceneOffsetY} />

      <EffectComposer>
        <Pixelation granularity={selectedProject ? 6.0 : 2.8} />
      </EffectComposer>
    </>
  )
}

export default function HeartMain() {
  const router = useRouter()
  const [selectedProject, setSelectedProject] = useState<SelectedProjectState | null>(null)
  const [particlePositions, setParticlePositions] = useState<THREE.Vector3[]>([])
  const controlsRef = useRef<any>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handlePositionsReady = useCallback((positions: THREE.Vector3[]) => {
    setParticlePositions(positions)
  }, [])

  const handleProjectClick = useCallback(
    (index: number) => {
      if (particlePositions.length === 0) return
      const targetPosition = particlePositions[index % particlePositions.length]
      // 이미 선택된 작업을 다시 클릭하면 선택 해제 → 원래 카메라 지점으로 복귀
      setSelectedProject((prev) =>
        prev?.index === index ? null : { project: heartProjects[index], index, targetPosition },
      )
    },
    [particlePositions],
  )

  const handleNavigate = useCallback(
    (project: Project) => {
      if (project.externalUrl) {
        window.open(project.externalUrl, '_blank', 'noopener,noreferrer')
      } else {
        router.push(`/works/${project.slug}`)
      }
    },
    [router],
  )

  return (
    <div className='absolute h-full min-h-dvh w-full bg-white'>
      <div className='absolute bottom-0 z-10 w-full p-4 md:left-2 md:top-[72px] md:w-[clamp(200px,33vw,50vw)]'>
        <div className='hidden md:block'>
          <HeartProjectList onProjectClick={handleProjectClick} selectedIndex={selectedProject?.index ?? null} />
        </div>
        <div className='block md:hidden'>
          <HeartProjectListMobile onProjectClick={handleProjectClick} selectedIndex={selectedProject?.index ?? null} />
        </div>
      </div>
      <div className='hidden md:block absolute bottom-0 left-0 right-0 z-[50] px-[30px] py-[12px] text-end text-label font-medium text-black'>
        I referenced this{' '}
        <a
          href='https://threejs.org/examples/webgl_postprocessing_pixel.html'
          target='_blank'
          rel='noopener noreferrer'
          className='text-blue-500 hover:underline'
        >
          code
        </a>
        .
      </div>

      <div className='h-full w-full'>
        <Canvas camera={{ position: OVERVIEW_POSITION, fov: 75, near: 0.1, far: 1000 }} gl={{ antialias: true }}>
          <Suspense fallback={null}>
            <Scene
              selectedProject={selectedProject}
              particlePositions={particlePositions}
              onPositionsReady={handlePositionsReady}
              controlsRef={controlsRef}
              onNavigate={handleNavigate}
              sceneOffsetX={isMobile && !selectedProject ? MOBILE_SCENE_OFFSET_X : 0}
              sceneOffsetY={isMobile ? MOBILE_SCENE_OFFSET_Y : 0}
              zoomDistance={isMobile ? MOBILE_ZOOM_DISTANCE : ZOOM_DISTANCE}
              lookOffsetX={isMobile ? 0 : -0.1}
            />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}
