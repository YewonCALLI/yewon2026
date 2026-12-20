export type ProjectSkill =
  | 'Tool Development'
  | 'AI & Society'
  | 'Computer Graphics'
  | 'Media Art'
  | 'Interaction Design'
  | 'Design Engineering'
  | 'Digital Fabrication'

export const ALL_SKILLS: ProjectSkill[] = [
  'Tool Development',
  'AI & Society',
  'Computer Graphics',
  'Digital Fabrication',
  'Design Engineering',
  'Interaction Design',
  'Media Art',
]

export interface Project {
  slug: string
  name: string
  parent?: string // slug of the project this one is an outcome of
  cover: string
  part?: string
  description?: string
  researchQuestion?: string
  keyFindings?: string
  award?: string
  exhibition?: string
  residency?: string
  publication?: string
  client?: string
  funded?: string[]
  created_date: string
  featured?: boolean
  skills?: ProjectSkill[]
  vimeoId?: string
  vimeoHash?: string // privacy hash (`h=`) required for unlisted Vimeo videos
  meta?: string // period / categories / venue, shown on cards and detail pages
  externalUrl?: string // no detail page: link straight to this URL
}

export const projects: Project[] = [
  {
    slug: 'robotic-drawing',
    name: 'Interactive Robotic Drawing on Curved Surfaces',
    cover: '/images/projects/robotic-drawing/cover1.webp',
    part: '',
    description:
      'A web drawing interface and robot pipeline that turns a sketch on a tablet into a marker drawing on a glass bottle, with no robot programming.',
    meta: '09.2026 - 12.2026 / Robotic Fabrication, Tool Development / CMU 48-555 Architectural Robotics',
    researchQuestion: '',
    keyFindings: '',
    created_date: '2026',
    skills: ['Digital Fabrication', 'Tool Development', 'Interaction Design'],
  },
  {
    slug: 'daily-folding-practice',
    parent: 'typofold',
    name: 'Daily Folding Practice',
    cover: '/images/projects/daily-folding-practice/cover.jpg',
    part: '',
    description:
      'Collaborated with type designer Namju Ok to further develop TypoFold.',
    meta: '04.2026 - 05.2026 / Computational Design, Interactive Media / Space PADO',
    researchQuestion: '',
    keyFindings: '',
    created_date: '2026',
    skills: ['Digital Fabrication', 'Interaction Design'],
  },
  {
    slug: 'samsung-design-membership-2026',
    name: '2026 Samsung Design Membership',
    cover: '/images/projects/samsung-design-membership-2026/cover.jpg',
    part: '',
    description: 'The online website for 2026 Samsung Design Membership.',
    meta: '06.2026 - 08.2026 / Design Engineering / Samsung Electronics',
    researchQuestion: '',
    keyFindings: '',
    created_date: '2026',
    skills: ['Design Engineering'],
    vimeoId: '1216876134',
    vimeoHash: 'b5132f6bf0',
  },
  {
    slug: 'weaving-letters',
    parent: 'typofold',
    name: 'Weaving Letters',
    cover: '/images/intro/intro4.jpg',
    part: '',
    description: 'A zine compiling the content of TypoFold, which I submitted as a poster paper to HCI Korea.',
    meta: '06.2026 - 07.2026 / Zine, Typography, Textile Pattern / bokbokbok, Hugan Books',
    researchQuestion: '',
    keyFindings: '',
    created_date: '2026',
    skills: ['Digital Fabrication'],
  },
  {
    slug: 'typofold',
    name: 'Typofold',
    cover: '/images/projects/typofold/cover.jpg',
    part: 'Tool development, Digital Fabrication',
    description: 'A design tool that converts 3D models into paper crafts.',
    meta: '09.2024 - Present / Computational Origami, Tool Development / Creative Awards, HCI Korea 2025',
    researchQuestion:
      'How can we provide the convenience of automation while not losing the sense of having made it yourself?',
    keyFindings:
      '2/3 of workshop participants (N=18) reported feeling genuine ownership over their physical output. Physical assembly through cutting and folding significantly strengthened attachment compared to digital-only creation.',
    award: 'HCI Korea Creative Awards 2025',
    exhibition: 'Slanted Magazine #47—Digital Tools (04/2026 Release)',
    funded: ['National Research Foundation (NRF)'],
    created_date: '2025',
    featured: true,
    skills: ['Tool Development', 'Computer Graphics', 'Digital Fabrication'],
    vimeoId: '1220276808',
  },
  {
    slug: 'franklin',
    name: 'Franklin',
    cover: '/images/projects/franklin/cover.jpg',
    part: 'AI Engineer, Backend Developer',
    description:
      "A gender-neutral Korean fairy tale generator using AI, addressing social biases in children's literature.",
    meta: '08.2022 - 08.2023 / Gender Debiasing, AI Writing / Smilegate AI Membership, Naver SW Scholarship, HCI Korea Conference 2023',
    researchQuestion: 'Why all fairytale girls want party, while all fairytale boys fight with dragons?',
    keyFindings:
      'Applied hard debiasing to Korean word embeddings, neutralizing indirect gender associations. Showcased at OnDream Society and 2023 HCI Korea Conference.',
    award: 'HCI Korea Creative Awards 2023',
    publication: 'Journal of Digital Contents Society',
    funded: ['Smilegate AI Membership', 'National Research Foundation (NRF)'],
    created_date: '2022',
    featured: true,
    skills: ['AI & Society', 'Tool Development'],
  },
  {
    slug: 'xr-science-museum',
    name: 'XR Science Museum',
    cover: '/images/projects/xr-science-museum/cover.jpg',
    part: 'UX/UI Designer, 3D Frontend Developer',
    description:
      '14 WebXR contents (websites) included in the MiraeN Science Digital Textbook for Elementary School 5th-6th Grade under the 2022 Revised Curriculum.',
    meta: '04.2025 - 12.2025 / Computer Graphics, EdTech / MiraeN',
    researchQuestion: 'How can interactive 3D simulations reduce instructional friction in digital science textbooks?',
    keyFindings:
      'Identified 3 key barriers in existing digital textbooks through teacher and student journey research. Designed 4 reusable XR experiment templates; platform launches March 2026 across multiple classrooms.',
    client: 'MiraeN',
    created_date: '2025',
    featured: true,
    skills: ['Tool Development', 'Computer Graphics'],
    vimeoId: '1151529949',
  },
  {
    slug: 'samsung-design-membership-2025',
    name: '2025 Samsung Design Membership',
    cover: '/images/projects/samsung-design-membership-2025/cover.jpg',
    part: 'Frontend Developer',
    description: 'The online website for 2025 Samsung Design Membership.',
    meta: '06.2025 - 08.2025 / Design Engineering / Samsung Electronics',
    client: 'Samsung Design Membership',
    created_date: '2025',
    skills: ['Design Engineering'],
    vimeoId: '1151368571',
  },
  {
    slug: 'silver-bell',
    name: 'Silver Bell',
    cover: '/images/projects/silver-bell/cover.jpg',
    part: 'Design Researcher, Application Developer',
    description: 'A research-based app that makes it easier for seniors with mobility challenges to start exercising.',
    meta: '07.2023 - 01.2024 / Design Research, Application Development / Young Artists Support Platform: Hwawon Scholarship',
    researchQuestion:
      'How can we reduce the burden that elderly people with limited mobility feel when starting exercise through a mobile interface?',
    keyFindings:
      'Field research with 76 participants (34 survey + 42 interviews) identified steep terrain and device unfamiliarity as primary barriers. Notification-first design reduced setup friction; color accessibility tested via color-blindness simulation.',
    residency: 'Total Museum of Contemporary Art',
    created_date: '2024',
    skills: ['AI & Society'],
    vimeoId: '1165424772',
  },
  {
    slug: 'word-wide-web',
    name: 'Word Wide Web',
    cover: '/images/projects/word-wide-web/cover.jpg',
    part: 'Graphic Designer, AI Engineer, Frontend Developer',
    description: 'A word-weaving platform that creates poems through connected synonyms.',
    meta: '07.2024 / Tool Development, Media Art / SFPC Summer 2024',
    researchQuestion: `Can a community's shared vocabulary become the foundation for a tool that supports poetic expression?`,
    residency: 'SFPC Summer 2024',
    created_date: '2024',
    skills: ['Media Art'],
  },
  {
    slug: 'ganpan',
    name: 'Ganpan',
    cover: '/images/projects/ganpan/cover.jpg',
    part: 'Graphic Designer, Frontend Developer',
    description: 'A Korean typography generation model based on signboard images in South Korea.',
    meta: '09.2024 - 12.2024 / Typography, Tool, Zine / 2024 ATC (Art&Technology Conference)',
    researchQuestion:
      'How can signage become a playful medium for people to engage with and archive the visual landscape of cities?',
    exhibition: '2024 ATC (Art&Technology Conference)',
    created_date: '2024',
    skills: ['Tool Development', 'AI & Society'],
    vimeoId: '1165433285',
  },
  {
    slug: 'memeproject',
    name: 'Memeproject',
    cover: '/images/projects/memeproject/cover.jpg',
    part: 'Graphic Designer, Frontend Developer',
    description:
      'An interactive website that explores meme origins, impact, and replication, and helps users create their own memes.',
    meta: '07.2023 - 01.2024 / Media Art / PlanT House, Hongcheon Art Museum',
    researchQuestion:
      'Can the logic of meme replication and evolution be experienced firsthand through interactive participation?',
    exhibition: 'PlanT House, Hongcheon Art Museum',
    created_date: '2023',
    skills: ['Tool Development', 'Media Art'],
  },
  {
    slug: 'sef-2023',
    name: 'Software Education Festival 2023',
    cover: '/images/projects/sef-2023/cover.jpg',
    part: 'Product Manager (Website)',
    description:
      "Website planning, UX writing and deployment for the NAVER Connect Foundation's Software Education Festival 2023.",
    meta: '05.2023 - 09.2023 / Web Planning, UX Writing / NAVER Connect Foundation',
    client: 'NAVER Connect Foundation',
    created_date: '2023',
    skills: ['Interaction Design'],
  },
  {
    slug: 'simulating-1-2-3',
    name: 'Simulating #1,2,3',
    cover: '/images/projects/simulating-1-2-3/cover.jpg',
    part: '3D Artist, Media Facade Developer',
    description: "Simulating gravity through Unreal Engine's Blueprint.",
    meta: '04.2023 / Media Art Performance, Physics / ACC Media Cube, Gwangju',
    exhibition: 'ACC Media Cube, Gwangju',
    created_date: '2023',
    skills: ['Computer Graphics', 'Media Art'],
    vimeoId: '833905494',
  },
  {
    slug: 'delta-individualism',
    name: 'delta-individualism',
    cover: '/images/projects/delta-individualism/cover.jpg',
    part: 'AI Engineer, Backend Developer',
    description: `Rube Goldberg machine that frames modern society as 'high-entropy,' linking distorted individualism to hatred, discrimination, and isolation, and proposing Tandava as a collective ritual of renewal toward the common good.`,
    researchQuestion: 'How can the concept of entropy explain the social consequences of hyper-individualism?',
    exhibition: '2022 ATC (Art&Technology Conference)',
    funded: ['National Research Foundation (NRF)'],
    created_date: '2022',
    meta: '01.2022 - 12.2022 / Media Art, Digital Fabrication / 2022 ATC (Art&Technology Conference)',
    skills: ['Digital Fabrication', 'Media Art'],
    vimeoId: '1151380515',
    externalUrl: 'https://vimeo.com/1151380515',
  },
  {
    slug: 'singlet-multiplet',
    name: 'Singlet & Multiplet',
    cover: '/images/projects/singlet-multiplet/cover.jpg',
    part: 'Creative Technologist',
    description: 'A media art performance exploring identity and quantum mechanics.',
    meta: '07.2021 - 01.2022 / Media Art, Physics / CICA Museum, Seoul Institute of the Arts',
    researchQuestion:
      'Can science offer answers to the confusion the ego feels when existing in multiple states simultaneously?',
    exhibition:
      '8th International New Media Art Exhibition, CICA Museum & Beyond the Lens : Nano Bio Nature, Seoul Institute of the Arts, IBS(Institute for Basic Science)',
    award:
      'First Award, Spin Art Contest 2021, Institute for Basic Science (IBS) & Center for Quantum Nanoscience (QNS)',
    created_date: '2021',
    skills: ['Media Art'],
  },
  {
    slug: 'draw-the-beat',
    name: 'Draw the Beat!',
    cover: '/images/projects/draw-the-beat/cover.jpg',
    part: 'Creative Technologist',
    description: 'A program that creates music by drawing.',
    meta: '09.2021 / Music, Tool / Course work for Creative Algorithms, Sogang University',
    researchQuestion: 'Is there a way to make music composition more intuitive and visual?',
    created_date: '2021',
    skills: ['Tool Development'],
    vimeoId: '1028274888',
  },
]
