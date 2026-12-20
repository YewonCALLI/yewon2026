'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/projects'

const TEXT_LINK_CLASS = 'underline underline-offset-[3px] transition-colors hover:text-neutral-500'

// internal paths use next/link; full URLs open in a new tab
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target='_blank' rel='noopener noreferrer' className={TEXT_LINK_CLASS}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={TEXT_LINK_CLASS}>
      {children}
    </Link>
  )
}

const INTRO: React.ReactNode[] = [
  <>
    Hi, there. I am Yewon Jang, a master&rsquo;s student in Computational Design at Carnegie Mellon University&apos;s
    School of Architecture.
  </>,
  <>
    My research focuses on computational origami and digital fabrication, particularly in turning digital 3D forms into
    objects people can cut, fold, and assemble by hand.
  </>,
  <>
    I received HCI Korea Conference Creative Awards twice, in 2025 and 2023. One was for{' '}
    <TextLink href='/works/typofold'>TypoFold</TextLink>, a tool that unfolds 3D typography into papercraft nets that
    people can print, cut, and assemble, which I developed under the advising of Professor Yongsoon Choi of the{' '}
    <TextLink href='https://lifestylemedia.org/'>lifestyle media group</TextLink> at Sogang University. The other was{' '}
    <TextLink href='/works/franklin'>Franklin</TextLink>, a gender-debiased Korean fairytale generator.
  </>,
  <>
    Before joining CMU, I graduated from Sogang University with bachelor&rsquo;s degrees in{' '}
    <TextLink href='https://creative.sogang.ac.kr/'>Art & Technology</TextLink> and Convergence Software. I worked as a
    3D web front-end engineer building interactive science simulations for{' '}
    <TextLink href='/works/xr-science-museum'>MiraeN&apos;s XR Science Museum</TextLink>. I also worked as a research
    assistant for Professor Kyootai Lee, a professor in the Graduate School of Management of Technology at Sogang
    University.
  </>,
]

const THEMES: {
  title: string
  body: string
  question: string
  projects: { text: string; href: string }[]
}[] = [
  {
    title: 'Computational Folding & Unfolding',
    body: 'I investigate how three-dimensional geometries can be unfolded into flat patterns and reconstructed into physical forms. In TypoFold, I developed computational methods for unfolding extruded 3D letterforms into papercraft nets. Building on this work, I aim to move beyond extruded geometries and investigate how different geometric and topological properties influence unfoldability. My goal is to develop computational methods that generate non-overlapping, physically realizable unfolding patterns across a broader range of three-dimensional forms.',
    question:
      'How do geometric and topological properties influence unfoldability, and how can computational methods address these constraints?',
    projects: [
      { text: 'Daily Folding Practice', href: '/works/daily-folding-practice' },
      { text: 'Weaving Letters', href: '/works/weaving-letters' },
    ],
  },
  {
    title: 'Fabrication-Aware Design Tools',
    body: 'A form that can be generated computationally is not necessarily easy to make by hand. Even a geometrically valid net can be difficult to assemble due to small glue tabs, complex cutting paths, or unclear folding sequences. I investigate how computational design tools can incorporate these practical constraints into the design process. My goal is to develop design tools that consider not only the feasibility of physical fabrication but also the effort, skill levels, and experiences of the people involved in making.',
    question:
      'How can computational design tools account for physical fabrication constraints and human effort in the making process?',
    projects: [{ text: 'TypoFold', href: '/works/typofold' }],
  },
  {
    title: 'Creative Agency in Human-Tool Collaboration',
    body: 'Automation makes creation easier, but it can also make the result feel like it belongs to the tool. I study how a tool can automate the tedious parts while leaving the maker enough physical and expressive involvement to feel the result is theirs. In a TypoFold workshop (N=18), two-thirds of participants said they felt real ownership over what they made, and cutting and folding by hand made them more attached to it than creating only on screen.',
    question: 'How can we provide the convenience of automation while not losing the sense of having made it yourself?',
    projects: [{ text: 'TypoFold', href: '/works/typofold' }],
  },
  {
    title: 'Responsible and Inclusive Computing',
    body: 'Digital technologies often reflect the assumptions embedded in their data and design processes. I investigate how these assumptions can create biases and barriers for different groups of people. In Franklin, I reduced gender bias in a Korean fairytale generator by debiasing its word embeddings.',
    question: 'Who does a technology leave out, and how can it be designed around them?',
    projects: [{ text: 'Franklin', href: '/works/franklin' }],
  },
]

const GOOGLE_SCHOLAR_URL = 'https://scholar.google.com/citations?hl=en&user=uU7H-LIAAAAJ'

type ProfileLine = string | { text: string; href: string }

const PROFILE: { label: string; lines: ProfileLine[]; note?: string }[] = [
  {
    label: 'Affiliation',
    lines: ['M.S. in Computational Design', 'Carnegie Mellon University', 'School of Architecture'],
    note: 'Aug 2026 – May 2028 (expected)',
  },
  {
    label: 'Education',
    lines: ['B.A.S. in Art & Technology', 'B.S. in Convergence Software', 'Sogang University'],
    note: '2020 – 2025, Cum Laude',
  },
  {
    label: 'Research Fields',
    lines: ['Computational Origami, Digital Fabrication,', 'Computer Graphics, Human–Computer Interaction'],
  },
  {
    label: 'External Links',
    lines: [
      { text: 'Google Scholar', href: GOOGLE_SCHOLAR_URL },
      { text: 'GitHub', href: 'https://github.com/YewonCALLI' },
      { text: 'LinkedIn', href: 'https://www.linkedin.com/in/yewon-jang-1a0b4b1b9/' },
      { text: 'Instagram', href: 'https://www.instagram.com/yewoncalli/' },
    ],
  },
]

const TEACHING = [
  {
    term: 'Winter 2025',
    text: 'Workshop Assistant, SEED Creative Workshop for Children, Smilegate FutureLab',
    note: 'Assisted the artist Ardong in running a web-based workshop on "Necessary Connections: Digital Citizen" for about 8 elementary and middle school students.',
  },
  {
    term: 'Fall 2022',
    text: 'Instructor and Organizer, Create your own AR snowball using SPARK AR, in collaboration with the Hyundai Motor Company Chung Mong-koo Foundation',
    note: 'Workshop for 8 participants interested in coding.',
  },
  {
    term: 'Spring 2022',
    text: 'Teaching Assistant, Intro to Creative Computing (AAT2004), Sogang University',
    note: 'Attended every session of this online course, mentored students, and answered their coding questions in p5.js and Processing.',
  },
]

const HONORS = [
  'Merit-based Scholarship, Carnegie Mellon University, Aug 2026',
  'Excellence Award, HCI Korea Creative Award Interactive Art Gallery, HCI Korea, Feb 2025',
  'Yuyeon Foundation Scholarship, Aug 2024',
  'Excellence Award(Humanities & Social Sciences), Sogang Integrated Technology & Engineering Contest, Jun 2024',
  'Excellence Award, HCI Korea Creative Award Capstone Project, HCI Korea, Feb 2023',
  'Grand Prize of the Young Artist Support Platform: Hwawon Scholarship (European Study & Travel), Total Museum of Contemporary Art, Sep 2023',
  'Grand Award (Engineering/Science), Sogang Integrated Technology & Engineering Contest, Nov 2022',
  'Grand Award (SW), Sogang Integrated Technology & Engineering Contest, Nov 2022',
  'Smilegate AI Membership, Smilegate Group, Aug 2022',
  'Excellence Award, Development of Metaverse-based Student Participatory Class, Sogang University, Mar 2022',
  'Naver SW Scholarship, Naver, Sep 2022',
  'First Award, Spin Art Contest, Institute for Basic Science (IBS) & Center for Quantum Nanoscience (QNS), Dec 2021',
  'Media Art Association President Award, Korea JoongAng Daily, Nov 2021',
  "Grand Award, Problem-Solving Team Project Competition 'World Created by Sogang', Sogang University, Jan 2021",
  'Second Prize in Physics, Taiwan International Science Fair, National Taiwan Science Education Center, Aug 2019',
]

const PUBLICATIONS = [
  {
    authors: 'Yewon Jang & Yongsoon Choi',
    title: 'TypoFold: A Creative Tool for Converting Code-Art based 3D Typography into Paper craft.',
    venue: 'Proceedings of HCI Korea, 2025.',
  },
  {
    authors: 'Jiin An*, Saetbyeol Leeyouk*, Yewon Jang*, & Dasaem Jeong',
    title: 'Construction of Debiased Korean AI Fairytale Generator.',
    venue: 'Journal of Digital Contents Society, 24(7), 1513-1528, 2023.',
    href: 'https://doi.org/10.9728/dcs.2023.24.7.1513',
  },
  {
    authors: 'Jiin An*, Saetbyeol Leeyouk*, Yewon Jang*, & Dasaem Jeong',
    title: 'Debiased Korean AI fairytale generator, <Franklin>.',
    venue: 'Proceedings of HCI Korea, 2023.',
  },
]

export default function ResearcherPage() {
  return (
    <>
      <Header title='Researcher' />
      <main className='min-h-dvh w-full bg-white px-[16px] pb-[100px] pt-[120px] text-ink md:px-[40px] md:pt-[160px]'>
        <div className='flex max-w-[720px] flex-col gap-[12px] text-body font-medium leading-snug text-black'>
          {INTRO.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <section className='mt-[80px]'>
          <h2 className='text-label font-medium'>Profile</h2>
          <div className='mt-[24px] flex flex-col gap-[32px] md:flex-row md:gap-[48px]'>
            <Image
              src='/images/profile/yewon3.jpg'
              alt='Yewon Jang'
              width={1400}
              height={1400}
              className='h-auto w-full max-w-[210px] shrink-0 self-start object-cover'
            />
            <dl className='min-w-0 max-w-[480px] flex-1'>
              {PROFILE.map((row) => (
                <div
                  key={row.label}
                  className='grid gap-[4px] border-t border-neutral-300 py-[10px] md:grid-cols-[110px_1fr] md:items-baseline'
                >
                  <dt className='text-label font-medium text-neutral-500'>{row.label}</dt>
                  <dd className='flex flex-col gap-[1px] text-label leading-snug text-black'>
                    {row.lines.map((line) =>
                      typeof line === 'string' ? (
                        <span key={line}>{line}</span>
                      ) : (
                        <a
                          key={line.text}
                          href={line.href}
                          target='_blank'
                          rel='noreferrer'
                          className='w-fit hover:text-neutral-500'
                        >
                          {line.text}
                        </a>
                      ),
                    )}
                    {row.note && <span className='mt-[2px] text-label'>{row.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className='mt-[80px]'>
          <h2 className='text-label font-medium'>Research Themes</h2>
          <ul className='mt-[24px] max-w-[720px] text-[14px] leading-snug space-y-[16px]'>
            {THEMES.map((theme, i) => (
              <li key={theme.title}>
                <span className='font-medium'>
                  {String(i + 1).padStart(2, '0')}. {theme.title}
                </span>
                <br />
                {theme.body}
                <br />
                <span className='italic'>Q. {theme.question}</span>
                <br />
                <span className='text-neutral-500'>Relevant Project: </span>
                {theme.projects.map((project, j) => (
                  <span key={project.href}>
                    {j > 0 && ', '}
                    <TextLink href={project.href}>{project.text}</TextLink>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className='mt-[80px]'>
          <h2 className='text-label font-medium'>Publications</h2>
          <ol className='mt-[24px] max-w-[720px] text-[14px] leading-snug space-y-[16px]'>
            {PUBLICATIONS.map((pub, i) => (
              <li key={pub.title}>
                <span className='font-medium'>
                  [{PUBLICATIONS.length - i}] {pub.title}
                </span>
                <br />
                {pub.authors}
                <br />
                {pub.venue}
                {pub.href && (
                  <>
                    {' '}
                    <a href={pub.href} target='_blank' rel='noreferrer' className='text-neutral-500 hover:text-black'>
                      DOI →
                    </a>
                  </>
                )}
              </li>
            ))}
          </ol>
          <p className='mt-[16px] text-[14px] leading-snug'>* equal contribution</p>
        </section>

        <section className='mt-[80px]'>
          <h2 className='text-label font-medium'>Honors & Scholarships</h2>
          <ul className='mt-[24px] flex max-w-[1080px] flex-col gap-[6px] text-[14px] text-bold leading-snug'>
            {HONORS.map((honor) => (
              <li key={honor}>{honor}</li>
            ))}
          </ul>
        </section>

        <section className='mt-[80px]'>
          <h2 className='text-label font-medium'>Teaching & Workshops</h2>
          <ul className='mt-[24px] max-w-[720px] text-[14px] leading-snug space-y-[16px]'>
            {TEACHING.map((item) => (
              <li key={`${item.term}-${item.text}`}>
                <span className='font-medium text-[14px]'>{item.term} </span>
                <br />
                {item.text}
                <br />
                <span className='text-[14px]'>{item.note}</span>
                <br />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
