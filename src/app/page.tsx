import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import imageLaptop from '@/images/laptop.jpg'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'

const ecosystem = [
  { name: 'Google', tag: 'Ex-Student Ambassador ’26' },
  { name: 'Google Developers Group', tag: 'Community Associate' },
  { name: 'Universitas Pamulang', tag: 'IT Specialist & Lab Ops' },
  { name: 'Matcha Labs', tag: 'Founder & Project Manager' },
  { name: 'ShopeePay SPARK', tag: 'Digital Growth Agent' },
  { name: 'DBS Coding Camp', tag: 'Full-Stack Web Cohort' },
  { name: 'Novo Club · Paragon', tag: 'Top 300 Sociopreneur' },
  { name: 'Contra · Upwork · Envato', tag: 'Global Freelance Drops' },
]

function Ecosystem() {
  return (
    <div className="mt-24 rounded-4xl bg-surface-inverted py-20 sm:mt-32 sm:py-32 lg:mt-56">
      <Container>
        <FadeIn className="flex items-center gap-x-8">
          <h2 className="text-center font-display text-sm font-semibold tracking-wider text-surface-inverted-foreground sm:text-left">
            Squads, orgs &amp; playgrounds RLabs has cooked with
          </h2>
          <div className="h-px flex-auto bg-surface-inverted-border" />
        </FadeIn>
        <FadeInStagger faster>
          <ul
            role="list"
            className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4"
          >
            {ecosystem.map((org) => (
              <li key={org.name}>
                <FadeIn>
                  <div className="border-l border-surface-inverted-border pl-4">
                    <p className="font-display text-lg font-semibold tracking-tight text-surface-inverted-foreground">
                      {org.name}
                    </p>
                    <p className="mt-1 text-xs text-surface-inverted-muted">
                      {org.tag}
                    </p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
      </Container>
    </div>
  )
}

function CaseStudies({
  caseStudies,
}: {
  caseStudies: Array<MDXEntry<CaseStudy>>
}) {
  return (
    <>
      <SectionIntro
        title="Shipping AI-native builds that actually hit different"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          For RLabs, AI isn’t some distant sci-fi flex — it’s literally today’s
          baseline. We fuse clean full-stack engineering, rock-solid cloud
          infra, and Gen AI so every drop feels personal, fast, and stupid
          smart.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <FadeIn key={caseStudy.href} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-foreground/5 transition hover:bg-surface-subtle sm:p-8">
                <h3>
                  <Link href={caseStudy.href}>
                    <span className="absolute inset-0 rounded-3xl" />
                    <Image
                      src={caseStudy.logo}
                      alt={caseStudy.client}
                      className="h-16 w-16"
                      unoptimized
                    />
                  </Link>
                </h3>
                <p className="mt-6 flex gap-x-2 text-sm text-foreground">
                  <time
                    dateTime={caseStudy.date.split('-')[0]}
                    className="font-semibold"
                  >
                    {caseStudy.date.split('-')[0]}
                  </time>
                  <span className="text-muted-foreground/50" aria-hidden="true">
                    /
                  </span>
                  <span>Lab Experiment</span>
                </p>
                <p className="mt-6 font-display text-2xl font-semibold text-foreground">
                  {caseStudy.title}
                </p>
                <p className="mt-4 text-base text-muted-foreground">
                  {caseStudy.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </>
  )
}

function Capabilities() {
  return (
    <>
      <SectionIntro
        eyebrow="What we cook"
        title="Where full-stack code, cloud muscle, and AI alchemy collide."
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          Not a code monkey — RLabs is Rizky Ramadhan’s personal R&amp;D lab
          turning wild ideas into scalable, bulletproof digital products from
          scratch.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
              <StylizedImage
                src={imageLaptop}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-[33rem] lg:pl-4">
            <ListItem title="Web, mobile & zero-friction UI/UX">
              From pixel-perfect UI slicing and custom CMS ops to full-stack web
              and mobile apps. Battle-tested across Contra, Envato, Upwork,
              Freelancer.com, and DBS Coding Camp so every click feels buttery
              smooth.
            </ListItem>
            <ListItem title="Generative AI & personal intelligence">
              Actively baking Generative AI, Gemini workflows, and smart
              automation straight into every product layer. The result? UX that
              isn’t just pretty — it’s lowkey genius.
            </ListItem>
            <ListItem title="Cloud architecture, DevOps & strict QA">
              Smooth CI/CD pipelines, smart cloud server load optimization so
              your bill doesn’t go nuclear, computer networking, data mining,
              and ruthless QA so apps scale to millions of users bug-free.
            </ListItem>
            <ListItem title="Community, tech advocacy & digital growth">
              Backed by Google Student Ambassador 2026 (picked from 81,000+
              applicants), GDG workshops, Novo Club Top 300 Sociopreneur vibes,
              and trend-aware ShopeePay SPARK growth plays.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata: Metadata = {
  description:
    'RLabs is Rizky Ramadhan’s personal AI, cloud & full-stack lab — building scalable, user-centered, and stupid-smart digital solutions from Jakarta.',
}

export default async function Home() {
  let caseStudies = (await loadCaseStudies()).slice(0, 3)

  return (
    <>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <FadeIn className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight text-balance text-foreground sm:text-7xl">
            RLabs — personal AI, cloud &amp; full-stack lab by Rizky Ramadhan.
          </h1>
          <p className="mt-6 text-xl text-muted-foreground">
            Full-Stack &amp; Cloud Architect, AI Alchemist, and Ex-Google
            Student Ambassador 2026 based in Jakarta. Not here to be a code
            monkey — RLabs bridges software engineering with Generative AI to
            ship scalable, bulletproof, zero-friction digital products from
            scratch.
          </p>
        </FadeIn>
      </Container>

      <Ecosystem />

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{
          name: 'Rizky Ramadhan',
          role: 'Founder & AI Alchemist at RLabs',
        }}
      >
        My vision is dead simple: bridge conventional software engineering with
        the infinite potential of AI, wrapped in rock-solid cloud infra — and
        build products that are actually smart and future-proof.
      </Testimonial>

      <Capabilities />

      <ContactSection />
    </>
  )
}
