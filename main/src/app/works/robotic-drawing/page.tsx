'use client'

import { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import { Header } from '@/components/projects'
import { projects } from '../projectlist'
import { Figure } from '../../../components/projects/Figure'
import { ProjectSidebar } from '../ProjectSidebar'

const accentColor = '#1F9E7A'

const imagePath = '/images/projects/robotic-drawing/'

const credits = ['Yewon Jang', 'Wenli Xiao', 'Diego Serna', 'Kunran Zhao']

const patternMethods = [
  { title: 'Freehand Drawing', desc: 'Draw directly on the interface', anchor: 'freehand' },
  { title: 'Image Processing', desc: 'Convert images into drawable lines', anchor: 'image-processing' },
  { title: 'Typography', desc: 'Turn text into grids, 3D forms and mazes', anchor: 'typography' },
  { title: 'Geometry', desc: 'Create repeated geometric patterns from rules', anchor: 'geometry' },
]

const sectionIds = ['overview', 'patterns', 'interface', 'robot', 'result'] as const

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className='text-label font-medium text-[#1F9E7A]'>{children}</p>
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='mt-[4px] max-w-[640px] text-title font-medium leading-snug text-black md:text-title'>{children}</h2>
  )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' className='underline hover:text-[#1F9E7A]'>
      {children}
    </a>
  )
}

function Chapter({
  id,
  kicker,
  title,
  children,
}: {
  id?: string
  kicker: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div
      id={id}
      className='flex scroll-mt-[110px] flex-col gap-[36px] border-t border-black pt-[40px] first:border-t-0 first:pt-0'
    >
      <div>
        <Kicker>{kicker}</Kicker>
        <SectionTitle>{title}</SectionTitle>
      </div>
      {children}
    </div>
  )
}

function Pair({ left, right, ratio = ['1', '1'] }: { left: string; right: string; ratio?: [string, string] }) {
  return (
    <div className='flex flex-col gap-[16px] md:flex-row'>
      <div style={{ flex: `${ratio[0]} 1 0%` }}>
        <Figure src={imagePath + left} />
      </div>
      <div style={{ flex: `${ratio[1]} 1 0%` }}>
        <Figure src={imagePath + right} />
      </div>
    </div>
  )
}

export default function RoboticDrawingPage() {
  const project = projects.find((p) => p.slug === 'robotic-drawing')
  if (!project) notFound()

  const [activeSection, setActiveSection] = useState<string>(sectionIds[0])
  const [isNavStuck, setIsNavStuck] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { root: null, rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel')
    if (!sentinel) return

    const observer = new IntersectionObserver(([entry]) => setIsNavStuck(entry.boundingClientRect.top < 61), {
      root: null,
      rootMargin: '-61px 0px 0px 0px',
      threshold: 0,
    })

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header title={project.name} accentColor={accentColor} light mobileLight={isNavStuck} />
      <main className='min-h-dvh w-full pt-[60px] text-ink'>
        <div className='flex w-full flex-col md:flex-row md:items-start'>
          {/* Left: full project list */}
          <ProjectSidebar activeSlug={project.slug} />

          {/* Right: project content */}
          <div className='min-w-0 flex-1 px-[22px] py-[24px] md:px-[40px] md:py-[40px]'>
            <div className='flex flex-col justify-between md:flex-row'>
              <h1 className='text-title font-medium md:max-w-[28%]'>{project.name}</h1>
              <div className='flex flex-col gap-[4px] text-body leading-relaxed lg:w-[70%]'>
                <p className='text-[#1F9E7A]'>{project.description}</p>
                <p className='text-ink'>{project.meta}</p>
                <p className='text-neutral-500'>{credits.join(', ')}</p>
              </div>
            </div>

            <div className='relative mt-[16px] aspect-video w-full'>
              <Figure src={imagePath + 'cover.webp'} />
            </div>

            {/* In-page section nav */}
            <div id='nav-sentinel' className='h-0' />
            <nav className='sticky top-[46px] z-10 -mx-[22px] md:top-[60px] mt-[24px] flex gap-x-[16px] overflow-x-auto border-y border-black bg-white px-[22px] md:border-t-0 py-[10px] no-scroll-bar md:-mx-[40px] md:px-[40px]'>
              {sectionIds.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`shrink-0 text-body capitalize transition-colors ${
                    activeSection === id ? 'font-medium text-black' : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  {id}
                </a>
              ))}
            </nav>

            <div className='mt-[32px] flex flex-col gap-[64px] text-body leading-relaxed'>
              {/* OVERVIEW */}
              <section id='overview' className='flex scroll-mt-[110px] flex-col gap-[56px] lg:w-[70%]'>
                <Chapter kicker='Overview' title='Demo Video'>
                  <div className='relative aspect-video w-full'>
                    <iframe
                      src='https://player.vimeo.com/video/1256818249?title=0&byline=0&portrait=0&dnt=1&playsinline=1'
                      title={`${project.name} demo video`}
                      allow='autoplay; fullscreen; picture-in-picture'
                      allowFullScreen
                      className='absolute inset-0 h-full w-full'
                    />
                  </div>
                </Chapter>

                <Chapter kicker='Background' title='Why Draw on a Bottle?'>
                  <p>
                    Our shared interest in art led us to explore how we could reuse the many empty wine bottles
                    discarded by bars as a medium for creative expression. Drawing directly on glass can turn each
                    bottle into a unique piece of art, but completing a single piece by hand can take hours. Traditional
                    printing methods for curved surfaces, such as screen printing and pad printing, are more
                    cost-effective for mass production, making individual customization expensive. While robotic arms
                    can draw on 3D surfaces, programming them requires specialized knowledge.
                  </p>
                  <Figure src={imagePath + 'background.webp'} />
                  <p>
                    With these challenges in mind, we set out to develop a system that combines the creativity of
                    hand-drawn sketches with the precision of a robotic arm. Our goal was to simplify the process of
                    transferring digital sketches from a tablet onto discarded glass bottles while{' '}
                    <span style={{ color: accentColor }}>
                      reducing the need for specialized robot programming skills.
                    </span>{' '}
                    To achieve this, we focused on four key objectives: creating an intuitive web-based drawing editor,
                    mapping 2D designs onto curved surfaces without distortion, supporting a wide variety of patterns,
                    and maintaining text legibility on curved glass.
                  </p>
                </Chapter>

                <Chapter kicker='Pipeline' title='How We Made It Work'>
                  <p>
                    Our pipeline consists of four main stages: inputs, pattern mapping, toolpath generation, and robotic
                    drawing.
                    <br />
                    First, users design patterns on a tablet, and the design data is sent to Grasshopper in JSON format
                    through an HTTP API. Using different mapping methods, we convert these 2D patterns into 3D curves on
                    the bottle surface. Next, we select the marker color and generate robot toolpaths based on the
                    calibrated setup. These toolpaths are then converted into RAPID code and tested in RobotStudio to
                    check for potential issues. Once the simulation passes, the ABB IRB 120 draws the pattern on the
                    physical bottle. We repeat this process for different marker colors or multiple bottles as needed.
                  </p>
                  <Figure src={imagePath + 'pipeline.webp'} />
                </Chapter>
              </section>

              {/* PATTERNS */}
              <section id='patterns' className='flex scroll-mt-[110px] flex-col gap-[56px] lg:w-[70%]'>
                <Chapter kicker='Patterns' title='Designing Patterns'>
                  <p>
                    In this project, a pattern is anything the robot draws: a freehand sketch, a photo turned into
                    lines, text, or a geometric rule. The interface offers several pattern modes in each of these
                    families, and every mode outputs plain vector lines, grouped by marker colour, that the robot can
                    follow.
                  </p>
                  <div className='grid grid-cols-1 gap-[12px] sm:grid-cols-2'>
                    {patternMethods.map((m, i) => (
                      <a
                        key={m.title}
                        href={`#${m.anchor}`}
                        className='flex flex-col gap-[6px] rounded-[12px] border border-black p-[20px] transition-colors hover:border-[#1F9E7A]'
                      >
                        <p className='text-label font-medium text-[#1F9E7A]'>{String(i + 1).padStart(2, '0')}.</p>
                        <p className='text-body font-medium text-black'>{m.title}</p>
                        <p className='text-label text-neutral-500'>{m.desc}</p>
                      </a>
                    ))}
                  </div>
                </Chapter>

                <Chapter id='freehand' kicker='Freehand Drawing' title='Seamless Patterns by Hand'>
                  <p>
                    Users draw a motif, then swap the left and right halves and the top and bottom halves of the tile,
                    so the edges meet in the middle where they can draw across the seams. A repeat preview shows how the
                    tile repeats as the number of columns and rows changes.
                  </p>
                  <Figure src={imagePath + 'freehand-seamless.webp'} />
                </Chapter>

                <Chapter id='image-processing' kicker='Image Processing' title='From Photos to Lines'>
                  <p>
                    We turn your photo into lines a marker can draw. Hatch fills each colour area with crisscrossing
                    lines, Parallel with straight, evenly spaced lines, and Scribble with loose, overlapping curves.
                    Each colour in the image goes on its own layer, one per marker.
                  </p>
                  <Figure src={imagePath + 'image-processing.webp'} />
                </Chapter>

                <Chapter id='typography' kicker='Typography' title='Grid Type, 3D Text and Maze Text'>
                  <div className='grid grid-cols-2 gap-[12px]'>
                    <div className='flex-row'>
                      <p>Grid-based typography</p>
                      <Figure src={imagePath + 'gridpattern.webp'} />
                    </div>
                    <div className='flex-row'>
                      <p>3D Typography</p>
                      <Figure src={imagePath + '3dtext.webp'} />
                    </div>
                  </div>
                  <div className='grid grid-cols-1 gap-[12px]'>
                    <p>Maze Text</p>
                    <Figure src={imagePath + 'maze-text.webp'} />
                  </div>
                </Chapter>

                <Chapter id='geometry' kicker='Geometry' title='Weave, Tile, L-system and Shards'>
                  <p>
                    Weaving patterns follow a warp/weft grid. Black cells put the warp on top, white cells the weft, and
                    each thread can take its own colour.
                  </p>
                  <Figure src={imagePath + 'weave.webp'} />
                  <p>
                    Tile patterns give every hexagonal cell a Y or Y′ shape. Each corner is shared by three cells, so
                    arms that meet at a corner join into one continuous line.
                  </p>
                  <Figure src={imagePath + 'tile.webp'} />
                  <p>
                    The L-system pattern started from the sky above CMU one day. Each row rewrites every symbol with its
                    rule, and a cell splits evenly among the symbols it becomes.
                  </p>
                  <Figure src={imagePath + 'lsystem.webp'} />
                </Chapter>

                <Chapter kicker='Legibility Test' title="Can you actually read a robot's handwriting?">
                  <p>
                    To find the smallest text the robot can draw legibly on curved glass, we started with Chinese. Its
                    dense strokes make it the hardest case, and the characters had to be at least 43.1 mm tall to stay
                    readable. We have also prepared test patterns in Latin and Korean, and next we want to find the
                    minimum size for these and other scripts.
                  </p>
                  <Figure src={imagePath + 'legibility.webp'} />
                </Chapter>
              </section>

              {/* INTERFACE */}
              <section id='interface' className='flex scroll-mt-[110px] flex-col gap-[56px] lg:w-[70%]'>
                <Chapter kicker='Drawing Interface' title='Just Draw on a Tablet'>
                  <p>
                    I designed and developed the web interface that brings all of the patterns above together. It is
                    made for people who don&apos;t know robots, and even for people who don&apos;t draw much. Beyond
                    freehand drawing, the pattern library helps anyone make the design they want.
                  </p>
                  <p>
                    On the tablet, users draw, edit their drawing and assign a marker colour to each line. A live
                    preview shows how the pattern repeats as they work. After entering the pairing code from the studio
                    computer, they press Apply, and the design is sent to Grasshopper through a local server, so they
                    can see it on the bottle right away.
                  </p>
                  <p>
                    On the Grasshopper side, I set up the HTTP requests that receive the design, and split the drawing
                    by colour so that each marker gets its own layer to draw.
                  </p>
                  <Figure src={imagePath + 'final-design-slide.webp'} />

                  <Figure src={imagePath + 'interface.webp'} />

                  <p>
                    The interface is open source on{' '}
                    <ExternalLink href='https://github.com/YewonCALLI/Robotic-Drawing-Interface'>GitHub</ExternalLink>.
                  </p>
                </Chapter>
              </section>

              {/* ROBOT */}
              <section id='robot' className='flex scroll-mt-[110px] flex-col gap-[56px] lg:w-[70%]'>
                <Chapter kicker='Tooling' title='End Effector and Fixture'>
                  <p>
                    Kunran designed and built the tool head and the bottle fixture. The holder is L-shaped: with the
                    marker at 90° to the wrist, turning just the last joint swings the pen around the bottle. A spring
                    behind the marker keeps the tip on the curved glass.
                  </p>
                  <div className='grid grid-cols-2 gap-[12px] sm:grid-cols-2'>
                    <Figure src={imagePath + 'end-effector.webp'} />
                    <Figure src={imagePath + 'fixture.webp'} />
                  </div>
                  <p>Diego built the calibration: before drawing, the robot taps four points on the bottle to check that the tip meets the glass.</p>
                  <Figure className='w-[400px]' src={imagePath + 'calibration.webp'} />
                </Chapter>

                <Chapter kicker='Planning' title='From Curves on the Bottle to Robot Targets'>
                  <p>
                    Diego built the Grasshopper script that turns the lines on the bottle into a path the robot can
                    follow. It breaks each line into points 5 mm apart and keeps the marker perpendicular to the glass
                    surface.
                  </p>
                  <Figure src={imagePath + 'planning-simulation.webp'} />
                </Chapter>

                <Chapter kicker='Fabrication' title='From Screen to Bottle'>
                  <p>
                    For each bottle we send the pattern, place it on the bottle, pick a marker colour, calibrate,
                    simulate and draw. To change colour we swap the marker and keep the bottle; for the next bottle, the
                    next share of the image is drawn at the same station.
                  </p>
                  <Figure src={imagePath + 'grasshopper.webp'} />
                  <Figure src={imagePath + 'robot-drawings.webp'} />
                </Chapter>
              </section>

              {/* RESULT */}
              <section id='result' className='flex scroll-mt-[110px] flex-col gap-[56px] lg:w-[70%]'>
                <Chapter kicker='Result' title='Artwork We Made'>
                  <Pair left='result-2.webp' right='pattern.webp' ratio={['1', '1']} />
                </Chapter>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
