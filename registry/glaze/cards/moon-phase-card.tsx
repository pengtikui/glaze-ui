import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES } from '@/lib/tokens'

export interface MoonPhaseCardProps extends CardTileProps<'s' | 'w' | 't' | 'l'> {
  /** Position in the lunar cycle: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter */
  phase: number
  /** Moonrise time */
  rise: string
  /** Moonset time */
  set: string
}

const PHASE_NAMES = ['新月', '蛾眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月']

/** Stars as [x, y, radius] in percent of the card */
const STARS = [
  [8, 62, 1], [16, 22, 1.5], [27, 46, 1], [36, 14, 1], [44, 70, 1.5], [52, 30, 1], [93, 16, 1.5], [90, 78, 1], [60, 88, 1],
] as const

/** Outline of the lit part of a moon with radius 50 at (50, 50) */
function litPath(phase: number) {
  const waxing = phase < 0.5
  const curve = Math.cos(phase * Math.PI * 2)
  const radius = Math.abs(curve) * 50
  const crescent = curve > 0
  const limb = waxing ? 1 : 0
  const terminator = crescent ? 1 - limb : limb
  return `M50 0A50 50 0 0 ${limb} 50 100A${radius} 50 0 0 ${terminator} 50 0Z`
}

export function MoonPhaseCard({ phase, rise, set, size = 's', tone = 'ink', className, ...props }: MoonPhaseCardProps) {
  const theme = TILE_THEMES[tone]
  const clip = React.useId()
  const cycle = ((phase % 1) + 1) % 1
  const lit = Math.round(((1 - Math.cos(cycle * Math.PI * 2)) / 2) * 100)
  const name = PHASE_NAMES[Math.round(cycle * 8) % 8]

  return (
    <Tile size={size} tone={tone} data-slot="moon-phase-card" className={cn('@container justify-end', className)} {...props}>
      <svg aria-hidden className="absolute inset-0 size-full">
        {STARS.map(([x, y, radius]) => (
          <circle key={`${x}-${y}`} cx={`${x}%`} cy={`${y}%`} r={radius} fill={theme.soft} />
        ))}
      </svg>
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label={`${name}，照亮 ${lit}%`}
        className={cn('absolute', size === 'l' ? 'top-8 end-8 size-32 @sm:size-72' : 'top-5 end-5 size-32')}
      >
        <circle cx="50" cy="50" r="50" fill={alpha(theme.ink, 12)} />
        <clipPath id={clip}>
          <path d={litPath(cycle)} />
        </clipPath>
        <path d={litPath(cycle)} fill="var(--glaze-lemon-100)" />
        <g fill="var(--glaze-lemon-300)" opacity="0.6" clipPath={`url(#${clip})`}>
          <circle cx="66" cy="34" r="9" />
          <circle cx="78" cy="56" r="6" />
          <circle cx="60" cy="68" r="7" />
          <circle cx="36" cy="52" r="5" />
        </g>
      </svg>
      <div className="relative flex flex-col gap-1">
        <span className="text-2xl font-semibold tracking-tight">{name}</span>
        <span className="flex gap-3 text-xs text-(--tile-soft) tabular-nums">
          <span>升 {rise}</span>
          <span>落 {set}</span>
        </span>
      </div>
    </Tile>
  )
}
