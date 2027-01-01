import { useId } from 'react'
import Image, { type ImageProps } from 'next/image'
import clsx from 'clsx'

const shapes = [
  {
    // 0: Chamfered RLabs viewport with orbiting diagonal spark shard
    width: 680,
    height: 680,
    path: 'M124 36 H596 L644 84 V452 L500 596 H96 L36 536 V124 Z M532 544 L644 432 V616 L596 644 H468 Z M36 36 L112 36 L36 112 Z',
    markers: [
      { x: 644, y: 36 },
      { x: 36, y: 644 },
    ],
  },
  {
    // 1: Asymmetric split-prism architectural lab mosaic
    width: 719,
    height: 680,
    path: 'M64 40 H448 L384 324 H24 Z M480 40 H676 L695 268 L416 324 Z M24 356 H376 L312 640 H64 L24 600 Z M408 356 L695 300 V580 L615 640 H344 Z',
    markers: [
      { x: 24, y: 24 },
      { x: 695, y: 656 },
    ],
  },
  {
    // 2: RLabs diamond-aperture lens flanked by star-inspired corner prisms
    width: 719,
    height: 680,
    path: 'M216 48 H576 L671 200 V496 L504 632 H144 L48 480 V184 Z M48 48 L176 48 L48 152 Z M671 536 V632 H544 Z',
    markers: [
      { x: 671, y: 48 },
      { x: 48, y: 632 },
    ],
  },
]

type ImagePropsWithOptionalAlt = Omit<ImageProps, 'alt'> & { alt?: string }

export function StylizedImage({
  shape = 0,
  className,
  ...props
}: ImagePropsWithOptionalAlt & { shape?: 0 | 1 | 2 }) {
  let id = useId()
  let { width, height, path, markers } = shapes[shape]

  return (
    <div
      className={clsx(className, 'group relative flex aspect-719/680 w-full')}
    >
      <svg viewBox={`0 0 ${width} ${height}`} fill="none" className="h-full">
        <g clipPath={`url(#${id}-clip)`}>
          <g className="origin-center scale-100 transition duration-500 motion-safe:group-hover:scale-105">
            <foreignObject width={width} height={height}>
              <Image
                alt=""
                className="w-full bg-muted object-cover grayscale transition duration-500 motion-safe:group-hover:grayscale-0"
                style={{ aspectRatio: `${width} / ${height}` }}
                {...props}
              />
            </foreignObject>
          </g>
          <use
            href={`#${id}-shape`}
            strokeWidth="2.5"
            className="stroke-foreground/15"
          />
        </g>

        {/* Subtle RLabs registration crosshairs */}
        <g className="stroke-foreground/25" strokeWidth="2">
          {markers.map(({ x, y }) => (
            <g key={`${x}-${y}`}>
              <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
              <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
            </g>
          ))}
        </g>

        <defs>
          <clipPath id={`${id}-clip`}>
            <path
              id={`${id}-shape`}
              d={path}
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}
