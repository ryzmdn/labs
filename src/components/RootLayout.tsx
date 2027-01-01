'use client'

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { motion, MotionConfig } from 'motion/react'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Footer } from '@/components/Footer'
import { GridPattern } from '@/components/GridPattern'
import { Logo, Logomark } from '@/components/Logo'
import { Offices } from '@/components/Offices'
import { SocialMedia } from '@/components/SocialMedia'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

const drawerEase = [0.22, 1, 0.36, 1] as const

const RootLayoutContext = createContext<{
  logoHovered: boolean
  setLogoHovered: React.Dispatch<React.SetStateAction<boolean>>
} | null>(null)

function XIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m5.636 4.223 14.142 14.142-1.414 1.414L4.222 5.637z" />
      <path d="M4.222 18.363 18.364 4.22l1.414 1.414L5.636 19.777z" />
    </svg>
  )
}

function MenuIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M2 6h20v2H2zM2 16h20v2H2z" />
    </svg>
  )
}

function Header({
  panelId,
  icon: Icon,
  expanded,
  onToggle,
  toggleRef,
  invert = false,
}: {
  panelId: string
  icon: React.ComponentType<{ className?: string }>
  expanded: boolean
  onToggle: () => void
  toggleRef: React.RefObject<HTMLButtonElement | null>
  invert?: boolean
}) {
  let { logoHovered, setLogoHovered } = useContext(RootLayoutContext)!

  return (
    <Container>
      <div className="flex items-center justify-between">
        <Link
          href="/"
          aria-label="Home"
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
        >
          <Logomark
            className="h-8 sm:hidden"
            invert={invert}
            filled={logoHovered}
          />
          <Logo
            className="hidden h-8 sm:block"
            invert={invert}
            filled={logoHovered}
          />
        </Link>
        <div className="flex items-center gap-x-8">
          <Button href="/contact" invert={invert}>
            Hit me up
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={onToggle}
            aria-expanded={expanded ? 'true' : 'false'}
            aria-controls={panelId}
            className={clsx(
              'group -m-2.5 rounded-full p-2.5 transition duration-200 active:scale-95',
              invert
                ? 'hover:bg-surface-inverted-foreground/10'
                : 'hover:bg-foreground/10',
            )}
            aria-label="Toggle navigation"
          >
            <motion.span
              className="block"
              animate={
                invert
                  ? {
                      rotate: expanded ? 0 : -45,
                      opacity: expanded ? 1 : 0,
                      scale: expanded ? 1 : 0.85,
                    }
                  : {
                      rotate: expanded ? 45 : 0,
                      opacity: expanded ? 0 : 1,
                      scale: expanded ? 0.85 : 1,
                    }
              }
              transition={{ duration: 0.3, ease: drawerEase }}
            >
              <Icon
                className={clsx(
                  'h-6 w-6 transition-colors duration-200',
                  invert
                    ? 'fill-surface-inverted-foreground group-hover:fill-surface-inverted-muted'
                    : 'fill-foreground group-hover:fill-muted-foreground',
                )}
              />
            </motion.span>
          </button>
        </div>
      </div>
    </Container>
  )
}

function NavigationRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="even:mt-px sm:bg-surface-inverted">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2">{children}</div>
      </Container>
    </div>
  )
}

function NavigationItem({
  href,
  index,
  expanded,
  children,
}: {
  href: string
  index: number
  expanded: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="group relative isolate -mx-6 bg-surface-inverted px-6 py-10 even:mt-px sm:mx-0 sm:px-0 sm:py-16 sm:odd:pr-16 sm:even:mt-0 sm:even:border-l sm:even:border-surface-inverted-border sm:even:pl-16"
    >
      <motion.span
        className="block"
        initial={false}
        animate={expanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{
          duration: 0.38,
          delay: expanded ? 0.12 + index * 0.055 : 0,
          ease: drawerEase,
        }}
      >
        <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-2">
          {children}
        </span>
      </motion.span>
      <span className="absolute inset-y-0 -z-10 w-screen bg-surface-inverted-elevated opacity-0 transition-opacity duration-300 group-odd:right-0 group-even:left-0 group-hover:opacity-100" />
    </Link>
  )
}

function Navigation({ expanded }: { expanded: boolean }) {
  return (
    <nav className="mt-px font-display text-5xl font-medium tracking-tight text-surface-inverted-foreground">
      <NavigationRow>
        <NavigationItem href="/work" index={0} expanded={expanded}>
          Lab Experiments
        </NavigationItem>
        <NavigationItem href="/about" index={1} expanded={expanded}>
          About RLabs
        </NavigationItem>
      </NavigationRow>
      <NavigationRow>
        <NavigationItem href="/process" index={2} expanded={expanded}>
          Lab Workflow
        </NavigationItem>
        <NavigationItem href="/blog" index={3} expanded={expanded}>
          Lab Notes
        </NavigationItem>
      </NavigationRow>
    </nav>
  )
}

function RootLayoutInner({ children }: { children: React.ReactNode }) {
  let panelId = useId()
  let [expanded, setExpanded] = useState(false)
  let openRef = useRef<React.ComponentRef<'button'>>(null)
  let closeRef = useRef<React.ComponentRef<'button'>>(null)
  let navRef = useRef<React.ComponentRef<'div'>>(null)
  let shouldReduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('a')?.href === window.location.href
      ) {
        setExpanded(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false)
        window.setTimeout(() => openRef.current?.focus({ preventScroll: true }))
      }
    }

    window.addEventListener('click', onClick)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  return (
    <MotionConfig
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.48, ease: drawerEase }
      }
    >
      <header>
        <div
          className="absolute top-2 right-0 left-0 z-40 pt-14"
          aria-hidden={expanded ? 'true' : undefined}
          inert={expanded}
        >
          <Header
            panelId={panelId}
            icon={MenuIcon}
            toggleRef={openRef}
            expanded={expanded}
            onToggle={() => {
              setExpanded((expanded) => !expanded)
              window.setTimeout(() =>
                closeRef.current?.focus({ preventScroll: true }),
              )
            }}
          />
        </div>

        <motion.div
          layout
          id={panelId}
          style={{ height: expanded ? 'auto' : '0.5rem' }}
          className="relative z-50 overflow-hidden bg-surface-inverted pt-2"
          aria-hidden={expanded ? undefined : 'true'}
          inert={!expanded}
        >
          <motion.div layout className="bg-surface-inverted-border">
            <div ref={navRef} className="bg-surface-inverted pt-14 pb-16">
              <Header
                invert
                panelId={panelId}
                icon={XIcon}
                toggleRef={closeRef}
                expanded={expanded}
                onToggle={() => {
                  setExpanded((expanded) => !expanded)
                  window.setTimeout(() =>
                    openRef.current?.focus({ preventScroll: true }),
                  )
                }}
              />
            </div>
            <Navigation expanded={expanded} />
            <div className="relative bg-surface-inverted before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-surface-inverted-border">
              <Container>
                <motion.div
                  initial={false}
                  animate={
                    expanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                  }
                  transition={{
                    duration: 0.36,
                    delay: expanded ? 0.28 : 0,
                    ease: drawerEase,
                  }}
                  className="grid grid-cols-1 gap-y-10 pt-10 pb-16 sm:grid-cols-2 sm:pt-16"
                >
                  <div>
                    <h2 className="font-display text-base font-semibold text-surface-inverted-foreground">
                      Lab coordinates
                    </h2>
                    <Offices
                      invert
                      className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2"
                    />
                  </div>
                  <div className="sm:border-l sm:border-transparent sm:pl-16">
                    <h2 className="font-display text-base font-semibold text-surface-inverted-foreground">
                      Slide into socials
                    </h2>
                    <SocialMedia className="mt-6" invert />
                  </div>
                </motion.div>
              </Container>
            </div>
          </motion.div>
        </motion.div>
      </header>

      <motion.div
        layout
        style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40 }}
        className="relative flex flex-auto overflow-hidden bg-background pt-14"
      >
        <motion.div
          layout
          className="relative isolate flex w-full flex-col pt-9"
        >
          <GridPattern
            className="absolute inset-x-0 -top-14 -z-10 h-[1000px] w-full [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-surface-subtle stroke-foreground/5"
            yOffset={-96}
            interactive
          />

          <main className="w-full flex-auto">{children}</main>

          <Footer />
        </motion.div>
      </motion.div>
    </MotionConfig>
  )
}

export function RootLayout({ children }: { children: React.ReactNode }) {
  let pathname = usePathname()
  let [logoHovered, setLogoHovered] = useState(false)

  return (
    <RootLayoutContext.Provider value={{ logoHovered, setLogoHovered }}>
      <RootLayoutInner key={pathname}>{children}</RootLayoutInner>
    </RootLayoutContext.Provider>
  )
}
