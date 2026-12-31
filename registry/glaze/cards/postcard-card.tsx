import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface PostcardCardProps extends CardTileProps<'w' | 'l'> {
  /** Picture on the left half */
  picture: string
  /** Describes the picture */
  alt: string
  /** Text written on the postcard */
  message: string
  /** Who signed it */
  from: string
  /** Address lines */
  to: string[]
  /** Place in the postmark */
  place: string
  /** Date in the postmark */
  date: string
  /** Small picture on the stamp; the main picture by default */
  stamp?: string
}

const PERFORATION = [
  ...Array.from({ length: 8 }, (_, i) => [[i * 8, 0], [i * 8, 68]]).flat(),
  ...Array.from({ length: 8 }, (_, i) => [[0, i * 8 + 6], [56, i * 8 + 6]]).flat(),
] as [number, number][]

export function PostcardCard({
  picture,
  alt,
  message,
  from,
  to,
  place,
  date,
  stamp = picture,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: PostcardCardProps) {
  const theme = TILE_THEMES[tone]
  const id = React.useId()

  return (
    <Tile size={size} tone={tone} data-slot="postcard-card" className={cn('flex-row justify-start gap-4 p-3', className)} {...props}>
      <img src={picture} alt={alt} className="w-2/5 shrink-0 rounded-inner object-cover" />
      <div className="relative flex min-w-0 flex-1 flex-col justify-between gap-3 py-2 pe-2">
        <svg viewBox="0 0 56 68" aria-hidden className="h-17 self-end">
          <rect width="56" height="68" fill={theme.track} />
          <image href={stamp} x="6" y="6" width="44" height="56" preserveAspectRatio="xMidYMid slice" />
          {/* Perforation: dots in the card color along the edge */}
          {PERFORATION.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill={theme.bg} />
          ))}
        </svg>
        <svg viewBox="0 0 140 70" aria-hidden className="absolute top-4 end-8 h-16 -rotate-12" fill="none" stroke={theme.soft}>
          <circle cx="35" cy="35" r="31" strokeWidth="1.5" />
          <circle cx="35" cy="35" r="20" strokeWidth="1" />
          <path d="M70 22q8-6 16 0t16 0t16 0t16 0M71 34q8-6 16 0t16 0t16 0t16 0M70 46q8-6 16 0t16 0t16 0t16 0" strokeWidth="1.5" />
          <path id={id} d="M10 35a25 25 0 0 1 50 0" stroke="none" />
          <text fill={theme.soft} stroke="none" fontSize="8" textAnchor="middle">
            <textPath href={`#${id}`} startOffset="50%">
              {place}
            </textPath>
          </text>
          <text x="35" y="38" fill={theme.soft} stroke="none" fontSize="8" textAnchor="middle">
            {date}
          </text>
        </svg>
        <p className="m-0 text-sm text-pretty">
          {message}
          <span className="mt-1 block font-medium">{from}</span>
        </p>
        <address className="flex flex-col text-xs text-(--tile-soft) not-italic">
          {to.map((line) => (
            <span key={line} className="border-b border-(--tile-track) py-1">
              {line}
            </span>
          ))}
        </address>
      </div>
    </Tile>
  )
}
