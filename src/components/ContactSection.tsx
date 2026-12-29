import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Offices } from '@/components/Offices'

export function ContactSection() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn className="-mx-6 rounded-4xl bg-surface-inverted px-6 py-20 sm:mx-0 sm:py-32 md:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium text-balance text-surface-inverted-foreground sm:text-4xl">
              Got an ambitious idea? Let’s cook in RLabs.
            </h2>
            <p className="mt-4 text-base text-surface-inverted-muted">
              Always down for a solid tech talk, wild full-stack + AI collabs,
              or brainstorming bleeding-edge cloud builds.
            </p>
            <div className="mt-6 flex">
              <Button href="/contact" invert>
                Slide in my inbox
              </Button>
            </div>
            <div className="mt-10 border-t border-surface-inverted-foreground/10 pt-10">
              <h3 className="font-display text-base font-semibold text-surface-inverted-foreground">
                Lab coordinates
              </h3>
              <Offices
                invert
                className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2"
              />
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}
