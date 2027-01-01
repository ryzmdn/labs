import clsx from 'clsx'

function Office({
  name,
  children,
  invert = false,
}: {
  name: string
  children: React.ReactNode
  invert?: boolean
}) {
  return (
    <address
      className={clsx(
        'text-sm not-italic',
        invert ? 'text-surface-inverted-muted' : 'text-muted-foreground',
      )}
    >
      <strong
        className={
          invert ? 'text-surface-inverted-foreground' : 'text-foreground'
        }
      >
        {name}
      </strong>
      <br />
      {children}
    </address>
  )
}

export function Offices({
  invert = false,
  ...props
}: React.ComponentPropsWithoutRef<'ul'> & { invert?: boolean }) {
  return (
    <ul role="list" {...props}>
      <li>
        <Office name="DKI Jakarta" invert={invert}>
          South Jakarta &amp; Greater Jakarta
          <br />
          Indonesia (Remote-First)
        </Office>
      </li>
      <li>
        <Office name="South Tangerang Lab" invert={invert}>
          Tangerang Selatan, Banten
          <br />
          Indonesia · +62 838-7037-7526
        </Office>
      </li>
    </ul>
  )
}
