import { type Metadata } from 'next'

import { Blockquote } from '@/components/Blockquote'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { GridPattern } from '@/components/GridPattern'
import { List, ListItem } from '@/components/List'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { TagList, TagListItem } from '@/components/TagList'
import imageLaptop from '@/images/laptop.jpg'
import imageMeeting from '@/images/meeting.jpg'
import imageWhiteboard from '@/images/whiteboard.jpg'

function Section({
  title,
  image,
  children,
}: {
  title: string
  image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  children: React.ReactNode
}) {
  return (
    <Container className="group/section [counter-increment:section]">
      <div className="lg:flex lg:items-center lg:justify-end lg:gap-x-8 lg:group-even/section:justify-start xl:gap-x-20">
        <div className="flex justify-center">
          <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
            <StylizedImage
              {...image}
              sizes="(min-width: 1024px) 41rem, 31rem"
              className="justify-center lg:justify-end lg:group-even/section:justify-start"
            />
          </FadeIn>
        </div>
        <div className="mt-12 lg:mt-0 lg:w-[37rem] lg:flex-none lg:group-even/section:order-first">
          <FadeIn>
            <div
              className="font-display text-base font-semibold before:text-muted-foreground/50 before:content-['/_'] after:text-foreground after:content-[counter(section,decimal-leading-zero)]"
              aria-hidden="true"
            />
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <div className="mt-6">{children}</div>
          </FadeIn>
        </div>
      </div>
    </Container>
  )
}

function SpecAndPrototype() {
  return (
    <Section title="Spec & Prototype" image={{ src: imageWhiteboard }}>
      <div className="space-y-6 text-base text-muted-foreground">
        <p>
          Before writing a single line of production code, RLabs locks in the{' '}
          <strong className="font-semibold text-foreground">vibe check</strong>{' '}
          and technical blueprint. Using spec-driven development (sharpened with
          Kiro), we map out user flows, data models, and system constraints
          early.
        </p>
        <p>
          Drawing from global freelance UX work on Upwork, Contra, and
          Freelancer.com, we translate raw user research into intuitive{' '}
          <strong className="font-semibold text-foreground">
            wireframes &amp; interactive prototypes
          </strong>{' '}
          — making sure the interface looks clean and converts before heavy
          engineering even starts.
        </p>
        <p>
          We also scope where{' '}
          <strong className="font-semibold text-foreground">
            Generative AI &amp; automation
          </strong>{' '}
          actually add real leverage instead of gimmicky bloat.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-foreground">
        In the lab kit
      </h3>
      <TagList className="mt-4">
        <TagListItem>Spec-Driven Dev (Kiro)</TagListItem>
        <TagListItem>User research &amp; wireframing</TagListItem>
        <TagListItem>Interactive prototyping</TagListItem>
        <TagListItem>Data mining &amp; system design</TagListItem>
        <TagListItem>AI feasibility check</TagListItem>
        <TagListItem>Cloud cost estimation</TagListItem>
      </TagList>
    </Section>
  )
}

function BuildAndAlchemy() {
  return (
    <Section title="Build & AI Alchemy" image={{ src: imageLaptop, shape: 1 }}>
      <div className="space-y-6 text-base text-muted-foreground">
        <p>
          This is where RLabs really cooks. We pair precision UI slicing and
          modern full-stack frameworks with rock-solid back-end logic — whether
          it’s an automated digital asset e-commerce platform, a custom CMS, or
          a Next.js web app.
        </p>
        <p>
          Because AI is today’s baseline, we wire in Generative AI,
          Gemini-powered productivity flows, and personal intelligence right
          into the product core so users get experiences that feel genuinely
          smart and zero-friction.
        </p>
        <p>
          Clean Git version control, modular dev templates (honed at Matcha Labs
          and Envato), and transparent async updates keep every sprint moving
          fast without the corporate lag.
        </p>
      </div>

      <Blockquote
        author={{
          name: 'Rizky Ramadhan',
          role: 'Founder & AI Alchemist, RLabs',
        }}
        className="mt-12"
      >
        We don’t just ship pretty front-ends or hacky scripts — RLabs engineers
        end-to-end digital experiences that feel natural, pixel-perfect, and
        ready to scale.
      </Blockquote>
    </Section>
  )
}

function QACloudAndShip() {
  return (
    <Section title="QA, Cloud & Ship" image={{ src: imageMeeting, shape: 2 }}>
      <div className="space-y-6 text-base text-muted-foreground">
        <p>
          Shipping half-baked code? Couldn’t be RLabs. Every release goes
          through{' '}
          <strong className="font-semibold text-foreground">
            strict Quality Assurance
          </strong>{' '}
          and security checks — the same rigor used to run institutional audit
          and accreditation systems at Universitas Pamulang’s LPM.
        </p>
        <p>
          We wire up smooth{' '}
          <strong className="font-semibold text-foreground">
            CI/CD pipelines
          </strong>{' '}
          and tune cloud server loads so performance stays blazing fast without
          torching your cloud budget.
        </p>
        <p>
          Post-launch, we keep the ecosystem humming with{' '}
          <strong className="font-semibold text-foreground">
            monitoring, CMS ops, and iteration
          </strong>{' '}
          so your product stays future-proof as users scale into the millions.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-foreground">
        Ship checklist
      </h3>
      <List className="mt-8">
        <ListItem title="Ruthless QA & Audits">
          End-to-end testing, visual consistency checks, and zero-drama bug
          squashing before anything hits prod.
        </ListItem>
        <ListItem title="Cloud & CI/CD Automation">
          Automated deployments, smart server load balancing, and computer
          networking fundamentals that keep infra lean and reliable.
        </ListItem>
        <ListItem title="Growth & Community Ready">
          Performance-tuned, SEO-clean, and built to pair with viral content and
          real community adoption.
        </ListItem>
      </List>
    </Section>
  )
}

function Values() {
  return (
    <div className="relative mt-24 pt-24 sm:mt-32 sm:pt-32 lg:mt-40 lg:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-linear-to-b from-surface-subtle">
        <GridPattern
          className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-muted stroke-foreground/5"
          yOffset={-270}
        />
      </div>

      <SectionIntro
        eyebrow="Lab values"
        title="How RLabs keeps every build locked in"
      >
        <p>
          No stiff agency playbook here — just six core habits that power every
          experiment, freelance drop, and community build coming out of RLabs.
        </p>
      </SectionIntro>

      <Container className="mt-24">
        <GridList>
          <GridListItem title="AI-Native">
            Generative AI and Personal Intelligence aren’t afterthoughts —
            they’re baked into the architecture from commit #1.
          </GridListItem>
          <GridListItem title="Pixel-Obsessed">
            From Envato templates to Contra designs, every layout is responsive,
            accessible, and zero-friction.
          </GridListItem>
          <GridListItem title="Cloud-Smart">
            High-performance infra with optimized server loads so you scale hard
            without your cloud bill crying.
          </GridListItem>
          <GridListItem title="Zero-Drama QA">
            Strict quality assurance and clean version control so launches stay
            calm, fast, and bug-free.
          </GridListItem>
          <GridListItem title="Community-Driven">
            Shaped by GDG Jakarta, Google Student Ambassador 2026, Novo Club,
            and mentoring students in the lab every week.
          </GridListItem>
          <GridListItem title="Future-Proof">
            Always tinkering with new tech stack combos at Matcha Labs and RLabs
            so yesterday’s bottlenecks never slow you down.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Lab Workflow',
  description:
    'How RLabs takes wild ideas from spec-driven prototypes to AI-native, cloud-optimized production apps.',
}

export default function Process() {
  return (
    <>
      <PageIntro
        eyebrow="Lab workflow"
        title="How RLabs cooks from raw idea to prod"
      >
        <p>
          Zero corporate red tape, maximum shipping velocity. Here’s the exact
          three-stage pipeline Rizky runs inside RLabs to turn ambitious
          concepts into scalable, AI-powered products.
        </p>
      </PageIntro>

      <div className="mt-24 space-y-24 [counter-reset:section] sm:mt-32 sm:space-y-32 lg:mt-40 lg:space-y-40">
        <SpecAndPrototype />
        <BuildAndAlchemy />
        <QACloudAndShip />
      </div>

      <Values />

      <ContactSection />
    </>
  )
}
