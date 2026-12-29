import { useId } from 'react'
import { type Metadata } from 'next'
import Link from 'next/link'

import { Border } from '@/components/Border'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Offices } from '@/components/Offices'
import { PageIntro } from '@/components/PageIntro'
import { SocialMedia } from '@/components/SocialMedia'

function TextInput({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'input'> & { label: string }) {
  let id = useId()

  return (
    <div className="group relative z-0 transition-all focus-within:z-10">
      <input
        type="text"
        id={id}
        {...props}
        placeholder=" "
        className="peer block w-full border border-input bg-transparent px-6 pt-12 pb-4 text-base/6 text-foreground ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-foreground focus:ring-ring/20 focus:outline-hidden"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-muted-foreground transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-foreground peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-foreground"
      >
        {label}
      </label>
    </div>
  )
}

function RadioInput({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'input'> & { label: string }) {
  return (
    <label className="flex gap-x-3">
      <input
        type="radio"
        {...props}
        className="h-6 w-6 flex-none appearance-none rounded-full border border-foreground/20 outline-hidden checked:border-[0.5rem] checked:border-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
      <span className="text-base/6 text-foreground">{label}</span>
    </label>
  )
}

function ContactForm() {
  return (
    <FadeIn className="lg:order-last">
      <form action="mailto:ryzmdn@gmail.com" method="post" encType="text/plain">
        <h2 className="font-display text-base font-semibold text-foreground">
          Drop a collab brief
        </h2>
        <div className="isolate mt-6 -space-y-px rounded-2xl bg-background/50">
          <TextInput label="Your name" name="name" autoComplete="name" />
          <TextInput
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
          />
          <TextInput
            label="Squad / Company / Campus"
            name="company"
            autoComplete="organization"
          />
          <TextInput
            label="Phone / WhatsApp"
            type="tel"
            name="phone"
            autoComplete="tel"
          />
          <TextInput label="Spill the tea on your idea" name="message" />
          <div className="border border-input px-6 py-8 first:rounded-t-2xl last:rounded-b-2xl">
            <fieldset>
              <legend className="text-base/6 text-muted-foreground">
                What are we cooking?
              </legend>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <RadioInput
                  label="Web / UI-UX Drop"
                  name="scope"
                  value="web-uiux"
                />
                <RadioInput
                  label="Full-Stack + Gen AI"
                  name="scope"
                  value="fullstack-ai"
                />
                <RadioInput
                  label="Cloud / DevOps / QA"
                  name="scope"
                  value="cloud-devops"
                />
                <RadioInput
                  label="Tech Talk / Community"
                  name="scope"
                  value="community"
                />
              </div>
            </fieldset>
          </div>
        </div>
        <Button type="submit" className="mt-10">
          Let’s build something wild
        </Button>
      </form>
    </FadeIn>
  )
}

function ContactDetails() {
  return (
    <FadeIn>
      <h2 className="font-display text-base font-semibold text-foreground">
        Lab coordinates
      </h2>
      <p className="mt-6 text-base text-muted-foreground">
        Based in DKI Jakarta &amp; South Tangerang, Indonesia — remote-first,
        always down for a coffee chat, tech talk, or ambitious async build.
      </p>

      <Offices className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2" />

      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-foreground">
          Direct pings
        </h2>
        <dl className="mt-6 grid grid-cols-1 gap-8 text-sm sm:grid-cols-2">
          {[
            ['Email', 'ryzmdn@gmail.com', 'mailto:ryzmdn@gmail.com'],
            ['Mobile / WA', '+62 838-7037-7526', 'tel:+6283870377526'],
            ['Personal Site', 'ryzmdn.net', 'https://ryzmdn.net'],
            [
              'LinkedIn',
              'linkedin.com/in/ryzmdn',
              'https://www.linkedin.com/in/ryzmdn',
            ],
          ].map(([label, text, href]) => (
            <div key={label}>
              <dt className="font-semibold text-foreground">{label}</dt>
              <dd>
                <Link
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    href.startsWith('http') ? 'noopener noreferrer' : undefined
                  }
                  className="text-muted-foreground hover:text-foreground"
                >
                  {text}
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </Border>

      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-foreground">
          Slide into socials
        </h2>
        <SocialMedia className="mt-6" />
      </Border>
    </FadeIn>
  )
}

export const metadata: Metadata = {
  title: 'Hit Me Up',
  description:
    'Always up for a good tech talk, ambitious full-stack & AI collab, or brainstorming cutting-edge cloud builds with RLabs.',
}

export default function Contact() {
  return (
    <>
      <PageIntro eyebrow="Hit up RLabs" title="Let’s cook something wild">
        <p>
          Always down for a solid tech talk, ambitious project collabs, or
          brainstorming the most cutting-edge AI trends. Let’s build something
          smart &amp; future-proof.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 gap-x-8 gap-y-24 lg:grid-cols-2">
          <ContactForm />
          <ContactDetails />
        </div>
      </Container>
    </>
  )
}
