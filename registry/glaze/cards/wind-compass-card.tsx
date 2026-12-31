import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface WindCompassCardProps extends CardTileProps<'s' | 't'> {
  /** Where the wind comes from, in degrees clockwise from north */
  degrees: number
  /** Wind speed, shown in the middle of the dial */
  speed: number
  /** Unit of the speed and gust */
  unit?: string
  /** Strongest gust in the same unit */
  gust?: number
}

const DIRECTIONS = ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
const CARDINALS = [
  { label: '北', x: 100, y: 34 },
  { label: '东', x: 167, y: 100 },
  { label: '南', x: 100, y: 167 },
  { label: '西', x: 34, y: 100 },
]

export function WindCompassCard({
  degrees,
  speed,
  unit = 'km/h',
  gust,
  size = 's',
  tone = 'aqua',
  className,
  ...props
}: WindCompassCardProps) {
  const theme = TILE_THEMES[tone]
  const direction = DIRECTIONS[Math.round((((degrees % 360) + 360) % 360) / 45) % 8]

  return (
    <Tile size={size} tone={tone} data-slot="wind-compass-card" className={cn('items-center p-3', size === 't' ? 'justify-start pt-8' : 'justify-center', className)} {...props}>
      <svg viewBox="0 0 200 200" role="img" aria-label={`${direction}风 ${speed} ${unit}`} className={size === 't' ? 'size-60' : 'size-44'}>
        {Array.from({ length: 72 }, (_, i) => (
          <line
            key={i}
            x1="100"
            x2="100"
            y1="4"
            y2={i % 6 === 0 ? 16 : 11}
            stroke={i % 6 === 0 ? theme.ink : theme.mutedBar}
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${i * 5} 100 100)`}
          />
        ))}
        {CARDINALS.map((cardinal) => (
          <text
            key={cardinal.label}
            x={cardinal.x}
            y={cardinal.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill={theme.soft}
            className="text-sm font-medium"
          >
            {cardinal.label}
          </text>
        ))}
        {/* The arrow flies with the wind: tail where it comes from, head where it goes */}
        <g transform={`rotate(${degrees + 180} 100 100)`} fill="none" stroke={theme.accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M100 178V146M100 54V24M86 40L100 24L114 40" />
          <circle cx="100" cy="182" r="5" />
        </g>
        <circle cx="100" cy="100" r="42" fill={theme.bg} />
        <text x="100" y="96" textAnchor="middle" dominantBaseline="central" fill={theme.ink} className="text-4xl font-bold tracking-tight">
          {speed}
        </text>
        <text x="100" y="124" textAnchor="middle" fill={theme.soft} className="text-xs">
          {unit}
        </text>
      </svg>
      <span className={cn('absolute bottom-4 left-5', size === 't' ? 'text-3xl font-semibold tracking-tight' : 'text-sm font-medium')}>{direction}风</span>
      {gust != null && <span className={cn('absolute right-5 bottom-4 text-(--tile-soft) tabular-nums', size === 't' ? 'text-sm leading-7' : 'text-xs')}>阵风 {gust}</span>}
    </Tile>
  )
}
