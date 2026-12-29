import { useId } from 'react'
import clsx from 'clsx'

export function Logomark({
  invert = false,
  filled = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
}) {
  let id = useId()

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <rect
        clipPath={`url(#${id}-clip)`}
        className={clsx(
          'h-8 transition-all duration-300',
          invert ? 'fill-surface-inverted-foreground' : 'fill-foreground',
          filled ? 'w-8' : 'w-0 group-hover/logo:w-8',
        )}
      />
      <use
        href={`#${id}-path`}
        className={
          invert ? 'stroke-surface-inverted-foreground' : 'stroke-foreground'
        }
        fill="none"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <defs>
        <path
          id={`${id}-path`}
          d="M1.7 1.7 L17 12.3 L25.8 6.1 L19.7 15 L30.3 30.3 L15 19.7 L6.1 25.8 L12.3 17 Z"
        />
        <clipPath id={`${id}-clip`}>
          <use href={`#${id}-path`} />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Logo({
  className,
  invert = false,
  filled = false,
  fillOnHover = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
  fillOnHover?: boolean
}) {
  return (
    <svg
      viewBox="0 0 132 32"
      aria-hidden="true"
      className={clsx(fillOnHover && 'group/logo', className)}
      {...props}
    >
      <Logomark
        preserveAspectRatio="xMinYMid meet"
        invert={invert}
        filled={filled}
      />
      <text
        x="40"
        y="23.5"
        className={clsx(
          'font-display text-[23px] font-semibold tracking-tight',
          invert ? 'fill-surface-inverted-foreground' : 'fill-foreground',
        )}
      >
        RLabs.
      </text>
    </svg>
  )
}
