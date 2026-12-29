import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Logo } from '@/components/Logo'
import { socialMediaProfiles } from '@/components/SocialMedia'

const navigation = [
  {
    title: 'Experiments',
    links: [
      { title: 'RemeFlow E-Commerce', href: '/work/remeflow-ecommerce' },
      { title: 'Matcha Labs', href: '/work/matcha-labs' },
      { title: 'UNPAM LPM & Lab Ops', href: '/work/unpam-lpm-lab' },
      {
        title: (
          <>
            Peep all builds <span aria-hidden="true">&rarr;</span>
          </>
        ),
        href: '/work',
      },
    ],
  },
  {
    title: 'RLabs',
    links: [
      { title: 'About RLabs', href: '/about' },
      { title: 'Lab Workflow', href: '/process' },
      { title: 'Lab Notes', href: '/blog' },
      { title: 'Hit me up', href: '/contact' },
    ],
  },
  {
    title: 'Connect',
    links: socialMediaProfiles,
  },
]

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {navigation.map((section, sectionIndex) => (
          <li key={sectionIndex}>
            <div className="font-display text-sm font-semibold tracking-wider text-foreground">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-muted-foreground">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="mt-4">
                  <Link
                    href={link.href}
                    target={
                      link.href.startsWith('http') ? '_blank' : undefined
                    }
                    rel={
                      link.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="transition hover:text-foreground"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ArrowIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 6" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3 10 .5v2H0v1h10v2L16 3Z"
      />
    </svg>
  )
}

function NewsletterForm() {
  return (
    <form className="max-w-sm">
      <h2 className="font-display text-sm font-semibold tracking-wider text-foreground">
        Catch the RLabs dispatch
      </h2>
      <p className="mt-4 text-sm text-muted-foreground">
        Drop your email for fresh AI experiments, cloud hacks, and real build
        logs. Zero corporate spam, fr.
      </p>
      <div className="relative mt-6">
        <input
          type="email"
          placeholder="your@email.com"
          autoComplete="email"
          aria-label="Email address"
          className="block w-full rounded-2xl border border-input bg-transparent py-4 pr-20 pl-6 text-base/6 text-foreground ring-4 ring-transparent transition placeholder:text-muted-foreground focus:border-foreground focus:ring-ring/20 focus:outline-hidden"
        />
        <div className="absolute inset-y-1 right-1 flex justify-end">
          <button
            type="submit"
            aria-label="Submit"
            className="flex aspect-square h-full items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:bg-primary/90"
          >
            <ArrowIcon className="w-4" />
          </button>
        </div>
      </div>
    </form>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="mt-24 w-full sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex lg:justify-end">
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-foreground/10 pt-12">
          <Link href="/" aria-label="Home">
            <Logo className="h-8" fillOnHover />
          </Link>
          <p className="text-sm text-muted-foreground">
            © RLabs by Rizky Ramadhan {new Date().getFullYear()}
          </p>
        </div>
      </FadeIn>
    </Container>
  )
}
