import { type Metadata } from 'next'

import { Border } from '@/components/Border'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { PageIntro } from '@/components/PageIntro'
import { PageLinks } from '@/components/PageLinks'
import { SectionIntro } from '@/components/SectionIntro'
import { StatList, StatListItem } from '@/components/StatList'
import { TagList, TagListItem } from '@/components/TagList'
import { loadArticles } from '@/lib/mdx'

function LabDNA() {
  return (
    <div className="mt-24 rounded-4xl bg-surface-inverted py-24 sm:mt-32 lg:mt-40 lg:py-32">
      <SectionIntro
        eyebrow="RLabs DNA"
        title="No fluff, no code-monkey energy — just real engineering."
        invert
      >
        <p>
          RLabs runs on three non-negotiable principles that keep every build
          fast, resilient, and ahead of the curve.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          <GridListItem title="AI is the baseline" invert>
            AI isn’t some future roadmap slide anymore. Every RLabs prototype
            actively bakes in Generative AI and Personal Intelligence for UX
            that traditional engineers straight-up sleep on.
          </GridListItem>
          <GridListItem title="Bulletproof cloud & QA" invert>
            From slick CI/CD pipelines and cost-optimized cloud servers to
            strict QA testing, every system is engineered to stay high-speed and
            ready to scale to millions of users without breaking a sweat.
          </GridListItem>
          <GridListItem title="Zero-friction craft" invert>
            Clean UI/UX isn’t optional. Whether it’s a campus quality system, a
            global freelance template, or an automated e-commerce engine, every
            interaction has to feel natural and pixel-perfect.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

const experienceGroups = [
  {
    title: 'Active Lab & Tech Missions',
    items: [
      {
        org: 'Universitas Pamulang',
        role: 'Information Technology Specialist (LPM)',
        period: 'Oct 2026 – Present · Tangerang Selatan',
        summary:
          'Running & maintaining internal quality assurance info systems at LPM, crunching academic evaluation data, and backing university audits & accreditation so institutional digital infra stays rock-solid and locked down.',
      },
      {
        org: 'Universitas Pamulang',
        role: 'Laboratory Assistant',
        period: 'Aug 2025 – Present · Tangerang Selatan',
        summary:
          'Keeping lab operations and digital ecosystems smooth with zero drama. Hands-on mentor and field tech keeping practicum rooms safe, chill, and high-standard.',
      },
      {
        org: 'Matcha Labs',
        role: 'Project Manager & Founder',
        period: 'Jul 2026 – Present · Tangerang Selatan',
        summary:
          'Founder & PM by day, experimental dev by night. Leading builds, remixing wild new tech stacks, cooking dev templates, and shipping real-world websites that actually move the needle.',
      },
      {
        org: 'Contra',
        role: 'Freelance Web Designer',
        period: 'Jul 2026 – Present · Remote',
        summary:
          'Crafting end-to-end digital experiences that just hit right. Way beyond coding — dialing in every micro-interaction so it feels natural, pixel-perfect, and zero-friction.',
      },
      {
        org: 'ShopeePay',
        role: 'SPARK Agent',
        period: 'Aug 2026 – Present · Tangerang Selatan',
        summary:
          'Active digital product advocate dropping trend-aware referral content across socials to level up new user growth and digital payment adoption.',
      },
      {
        org: 'Google Developers Group',
        role: 'Community Associate',
        period: 'Apr 2026 – Present · South Jakarta',
        summary:
          'Tech community builder organizing workshops, tech talks, and collab sessions with local devs — creating inclusive, interactive spaces to stay locked in on the latest tech waves.',
      },
    ],
  },
  {
    title: 'Past Drops & Global Freelance',
    items: [
      {
        org: 'Google',
        role: 'Google Student Ambassador',
        period: 'Apr 2026 – Aug 2026 · South Jakarta',
        summary:
          'Picked out of 81,000+ applicants nationwide! Campus tech & brand advocate driving Google tech adoption through collabs, awareness campaigns, and weekly Google AI educational content.',
      },
      {
        org: 'Novo Club by Paragon Corp',
        role: 'Community Associate · Top 300 Sociopreneur',
        period: 'Apr 2026 – Oct 2026 · South Jakarta',
        summary:
          'Accelerated youth leadership & soft skills via community programs, expanded member engagement, and drove real campus & social impact as a Top 300 Sociopreneur.',
      },
      {
        org: 'Coding Camp powered by DBS Foundation',
        role: 'Full-Stack Web Developer Cohort',
        period: 'Feb 2026 – Jul 2026 · South Jakarta',
        summary:
          'Intensive end-to-end full-stack grind — from precision UI slicing to back-end architecture, sharpening modern industry coding practices and problem-solving.',
      },
      {
        org: 'Universitas Pamulang',
        role: 'Web Administrator',
        period: 'Sep 2025 – Feb 2026 · Tangerang Selatan',
        summary:
          'Handled end-to-end web content via CMS from curation to launch, boosting digital performance and keeping visual consistency on-brand.',
      },
      {
        org: 'Envato',
        role: 'Freelance Web Developer',
        period: 'Aug 2025 – Dec 2025 · Remote',
        summary:
          'Sliced & crafted aesthetic, responsive, high-converting web UIs and customizable pixel-perfect templates ready for global creators and devs.',
      },
      {
        org: 'Upwork & Freelancer.com',
        role: 'Freelance Web Designer & Developer',
        period: 'Oct 2024 – Jun 2025 · Remote',
        summary:
          'Shipped intuitive wireframes, prototypes, accessible UIs, and high-speed responsive landing pages for global clients with clean Git workflows and on-time delivery.',
      },
      {
        org: 'MS Digital Printing',
        role: 'Information Technology Associate',
        period: 'Oct 2021 – Dec 2021 · Pondok Aren',
        summary:
          'Early-career tech & digital support specialist syncing operational systems with accurate design prep so digital assets and print outputs always passed client standards.',
      },
    ],
  },
]

const certifications = [
  'Akselerasi Karier dan Produktivitas dengan Gemini',
  'Spec-Driven Development dengan Kiro',
  'Belajar Dasar AI',
  'Belajar Dasar Pemrograman JavaScript',
  'Belajar Dasar Pemrograman Web',
]

const honors = [
  {
    title: 'Google Student Ambassador 2026',
    detail: 'Selected among 81,000+ applicants nationwide across Indonesia.',
  },
  {
    title: 'Featured UNPAM Google Student Ambassador',
    detail:
      'Spotlighted in “Puluhan Mahasiswa Universitas Pamulang Berhasil Terpilih Sebagai Google Student Ambassador 2026”.',
  },
  {
    title: 'Top 300 Sociopreneur',
    detail:
      'Recognized for youth leadership and community impact in Novo Club by Paragon Corp.',
  },
]

const publications = [
  {
    title:
      'Rancang Bangun E-Commerce Aset Digital Terintegrasi Otomatisasi Pembayaran dan Manajemen Lisensi',
    detail:
      'Built an automated digital asset e-commerce platform with payment automation & license management to optimize RemeFlow Digital Agency operations.',
  },
  {
    title:
      'Mahasiswa Unpam Berdayakan Perpustakaan SMPN 41 untuk Tingkatkan Literasi',
    detail:
      'Community empowerment initiative modernizing SMPN 41’s school library to boost student literacy.',
  },
]

function TrackRecord() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <div className="space-y-24">
        {experienceGroups.map((group) => (
          <FadeInStagger key={group.title}>
            <Border as={FadeIn} />
            <div className="grid grid-cols-1 gap-6 pt-12 sm:pt-16 lg:grid-cols-4 xl:gap-8">
              <FadeIn>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  {group.title}
                </h2>
              </FadeIn>
              <div className="lg:col-span-3">
                <ul
                  role="list"
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:gap-8"
                >
                  {group.items.map((item) => (
                    <li key={`${item.org}-${item.role}`}>
                      <FadeIn>
                        <div className="flex h-full flex-col justify-between rounded-3xl bg-surface-subtle p-6 ring-1 ring-foreground/5 sm:p-8">
                          <div>
                            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                              {item.period}
                            </p>
                            <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                              {item.role}
                            </h3>
                            <p className="text-sm font-medium text-foreground/80">
                              {item.org}
                            </p>
                            <p className="mt-4 text-sm text-muted-foreground">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                      </FadeIn>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeInStagger>
        ))}

        <FadeInStagger>
          <Border as={FadeIn} />
          <div className="grid grid-cols-1 gap-6 pt-12 sm:pt-16 lg:grid-cols-4 xl:gap-8">
            <FadeIn>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Education &amp; Stack
              </h2>
            </FadeIn>
            <div className="space-y-10 lg:col-span-3">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FadeIn>
                  <div className="rounded-3xl bg-surface-subtle p-6 ring-1 ring-foreground/5 sm:p-8">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Aug 2023 – Aug 2027
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                      Universitas Pamulang
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Bachelor of Engineering (BE), Computer Science
                    </p>
                  </div>
                </FadeIn>
                <FadeIn>
                  <div className="rounded-3xl bg-surface-subtle p-6 ring-1 ring-foreground/5 sm:p-8">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Jul 2020 – May 2023
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                      SMK Islamiyah Ciputat
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Intermedia / Multimedia
                    </p>
                  </div>
                </FadeIn>
              </div>

              <FadeIn>
                <h3 className="font-display text-base font-semibold text-foreground">
                  Core Skills &amp; Languages
                </h3>
                <TagList className="mt-4">
                  <TagListItem>Software Development</TagListItem>
                  <TagListItem>Data Mining</TagListItem>
                  <TagListItem>Computer Networking</TagListItem>
                  <TagListItem>Cloud &amp; DevOps Automation</TagListItem>
                  <TagListItem>Generative AI &amp; Gemini</TagListItem>
                  <TagListItem>Bahasa Indonesia (Native)</TagListItem>
                  <TagListItem>English (Elementary)</TagListItem>
                  <TagListItem>Japanese (Elementary)</TagListItem>
                  <TagListItem>Arabic (Elementary)</TagListItem>
                </TagList>
              </FadeIn>
            </div>
          </div>
        </FadeInStagger>

        <FadeInStagger>
          <Border as={FadeIn} />
          <div className="grid grid-cols-1 gap-6 pt-12 sm:pt-16 lg:grid-cols-4 xl:gap-8">
            <FadeIn>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Badges, Honors &amp; Papers
              </h2>
            </FadeIn>
            <div className="space-y-10 lg:col-span-3">
              <FadeIn>
                <h3 className="font-display text-base font-semibold text-foreground">
                  Certifications
                </h3>
                <TagList className="mt-4">
                  {certifications.map((cert) => (
                    <TagListItem key={cert}>{cert}</TagListItem>
                  ))}
                </TagList>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {honors.map((honor) => (
                  <FadeIn key={honor.title}>
                    <div className="h-full rounded-3xl bg-surface-subtle p-6 ring-1 ring-foreground/5">
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {honor.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {honor.detail}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-semibold text-foreground">
                  Publications &amp; Features
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {publications.map((pub) => (
                    <FadeIn key={pub.title}>
                      <div className="h-full rounded-3xl bg-surface-subtle p-6 ring-1 ring-foreground/5">
                        <h4 className="font-display text-base font-semibold text-foreground">
                          {pub.title}
                        </h4>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {pub.detail}
                        </p>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInStagger>
      </div>
    </Container>
  )
}

export const metadata: Metadata = {
  title: 'About RLabs',
  description:
    'Meet Rizky Ramadhan — Full-Stack & Cloud Architect, AI Alchemist, and Ex-Google Student Ambassador 2026 running RLabs from Jakarta.',
}

export default async function About() {
  let blogArticles = (await loadArticles()).slice(0, 2)

  return (
    <>
      <PageIntro
        eyebrow="About RLabs"
        title="Not a code monkey — an AI Alchemist building from zero to scale."
      >
        <p>
          Yo, I’m Rizky Ramadhan — Full-Stack &amp; Cloud Architect, AI
          Alchemist, and the brain behind RLabs. Based in DKI Jakarta &amp;
          South Tangerang, Indonesia.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            My sweet spot sits right at the intersection of Web &amp; Mobile
            Development, clean UI/UX, DevOps &amp; Cloud Automation, and strict
            Quality Assurance — all wrapped in a modern tech stack. I don’t just
            slap code together; I architect scalable, bulletproof systems from
            day one.
          </p>
          <p>
            From designing smooth CI/CD pipelines and trimming cloud server
            bills so your wallet stays healthy, to running campus labs, leading
            Matcha Labs, and advocating Google AI as a 2026 Google Student
            Ambassador — RLabs is where conventional software engineering levels
            up with Generative AI.
          </p>
        </div>
      </PageIntro>
      <Container className="mt-16">
        <StatList>
          <StatListItem
            value="81,000+"
            label="Applicants beat for Google Student Ambassador ’26"
          />
          <StatListItem
            value="Top 300"
            label="Sociopreneur at Novo Club by Paragon Corp"
          />
          <StatListItem
            value="13+"
            label="Lab, engineering, freelance & community roles"
          />
        </StatList>
      </Container>

      <LabDNA />

      <TrackRecord />

      <PageLinks
        className="mt-24 sm:mt-32 lg:mt-40"
        title="Fresh from Lab Notes"
        intro="Deep dives, publications, and straight-up honest takeaways from building AI-native web apps, running labs, and vibing with Indonesia’s dev communities."
        pages={blogArticles}
      />

      <ContactSection />
    </>
  )
}
