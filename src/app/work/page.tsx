import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Blockquote } from '@/components/Blockquote'
import { Border } from '@/components/Border'
import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { Testimonial } from '@/components/Testimonial'
import { formatDate } from '@/lib/formatDate'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'

function CaseStudies({
  caseStudies,
}: {
  caseStudies: Array<MDXEntry<CaseStudy>>
}) {
  return (
    <Container className="mt-40">
      <FadeIn>
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Featured lab drops
        </h2>
      </FadeIn>
      <div className="mt-10 space-y-20 sm:space-y-24 lg:space-y-32">
        {caseStudies.map((caseStudy) => (
          <FadeIn key={caseStudy.client}>
            <article>
              <Border className="grid grid-cols-3 gap-x-8 gap-y-8 pt-16">
                <div className="col-span-full sm:flex sm:items-center sm:justify-between sm:gap-x-8 lg:col-span-1 lg:block">
                  <div className="sm:flex sm:items-center sm:gap-x-6 lg:block">
                    <Image
                      src={caseStudy.logo}
                      alt=""
                      className="h-16 w-16 flex-none"
                      unoptimized
                    />
                    <h3 className="mt-6 text-sm font-semibold text-foreground sm:mt-0 lg:mt-8">
                      {caseStudy.client}
                    </h3>
                  </div>
                  <div className="mt-1 flex gap-x-4 sm:mt-0 lg:block">
                    <p className="text-sm tracking-tight text-foreground after:ml-4 after:font-semibold after:text-muted-foreground/50 after:content-['/'] lg:mt-2 lg:after:hidden">
                      {caseStudy.service}
                    </p>
                    <p className="text-sm text-foreground lg:mt-2">
                      <time dateTime={caseStudy.date}>
                        {formatDate(caseStudy.date)}
                      </time>
                    </p>
                  </div>
                </div>
                <div className="col-span-full lg:col-span-2 lg:max-w-2xl">
                  <p className="font-display text-4xl font-medium text-foreground">
                    <Link href={caseStudy.href}>{caseStudy.title}</Link>
                  </p>
                  <div className="mt-6 space-y-6 text-base text-muted-foreground">
                    {caseStudy.summary.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-8 flex">
                    <Button
                      href={caseStudy.href}
                      aria-label={`Peep experiment: ${caseStudy.client}`}
                    >
                      Peep experiment
                    </Button>
                  </div>
                  {caseStudy.testimonial && (
                    <Blockquote
                      author={caseStudy.testimonial.author}
                      className="mt-12"
                    >
                      {caseStudy.testimonial.content}
                    </Blockquote>
                  )}
                </div>
              </Border>
            </article>
          </FadeIn>
        ))}
      </div>
    </Container>
  )
}

const playgrounds = [
  { name: 'Google', detail: 'Ex-Student Ambassador 2026' },
  { name: 'Google Developers Group', detail: 'Community Associate' },
  {
    name: 'Universitas Pamulang',
    detail: 'IT Specialist · Lab Assistant · Web Admin',
  },
  { name: 'Matcha Labs', detail: 'Founder & Project Manager' },
  { name: 'ShopeePay SPARK', detail: 'Digital Growth Agent' },
  { name: 'DBS Coding Camp', detail: 'Full-Stack Web Developer Cohort' },
  { name: 'Novo Club · Paragon Corp', detail: 'Top 300 Sociopreneur' },
  { name: 'Contra · Envato · Upwork', detail: 'Global Freelance UI & Dev' },
]

function Playgrounds() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Ecosystems &amp; squads RLabs has rolled with
        </h2>
      </FadeIn>
      <FadeInStagger className="mt-10" faster>
        <Border as={FadeIn} />
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {playgrounds.map((item) => (
            <li key={item.name} className="group">
              <FadeIn className="overflow-hidden">
                <Border className="pt-10 group-[&:nth-child(-n+2)]:-mt-px sm:group-[&:nth-child(3)]:-mt-px lg:group-[&:nth-child(4)]:-mt-px">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.detail}
                  </p>
                </Border>
              </FadeIn>
            </li>
          ))}
        </ul>
      </FadeInStagger>
    </Container>
  )
}

export const metadata: Metadata = {
  title: 'Lab Experiments',
  description:
    'Real-world builds, automated platforms, and experimental web drops shipped from RLabs by Rizky Ramadhan.',
}

export default async function Work() {
  let caseStudies = await loadCaseStudies()

  return (
    <>
      <PageIntro
        eyebrow="Lab experiments"
        title="Real-world builds that actually slap."
      >
        <p>
          From automated digital asset e-commerce and experimental Matcha Labs
          dev templates to institutional quality systems at Universitas Pamulang
          — here’s what’s been cooking inside RLabs.
        </p>
      </PageIntro>

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{
          name: 'Google Student Ambassador 2026',
          role: 'Selected among 81,000+ applicants nationwide',
        }}
      >
        Whether it’s shipping full-stack cloud systems, mentoring in the campus
        lab, or pushing Google AI literacy every week — <em>RLabs</em> is all
        about real impact over empty hype.
      </Testimonial>

      <Playgrounds />

      <ContactSection />
    </>
  )
}
