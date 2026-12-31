import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface TransitBoardCardProps extends CardTileProps<'t' | 'l'> {
  /** Stop name */
  stop: string
  /** Walking distance or stop number */
  subtitle?: string
  /** Lines that stop here */
  departures: TransitDeparture[]
}

export interface TransitDeparture {
  /** Line number */
  line: string
  /** Last stop in this direction */
  destination: string
  /** Minutes until the next one; 0 means it is arriving */
  minutes: number
  /** Minutes until the one after it */
  following?: number
  hue?: Hue
}

export function TransitBoardCard({
  stop,
  subtitle,
  departures,
  size = 't',
  tone = 'white',
  className,
  ...props
}: TransitBoardCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="transit-board-card" className={cn('justify-start gap-5', className)} {...props}>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-lg font-semibold">{stop}</span>
        {subtitle && <span className="truncate text-sm text-(--tile-soft)">{subtitle}</span>}
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col justify-between gap-4 p-0">
        {departures.map((d) => {
          const palette = HUE_PALETTES[d.hue ?? 'accent']
          return (
            <li key={`${d.line}-${d.destination}`} className="flex items-center gap-3">
              <span
                className="grid h-9 min-w-14 shrink-0 place-items-center rounded-item px-2 text-sm font-semibold"
                style={{ backgroundColor: palette[700], color: 'var(--glaze-on-inverse)' }}
              >
                {d.line}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm">{d.destination}</span>
              <span className="flex shrink-0 flex-col items-end">
                <span className="text-base font-semibold">{d.minutes === 0 ? '进站' : `${d.minutes} 分`}</span>
                {d.following !== undefined && (
                  <span className="text-xs text-(--tile-soft)">下一班 {d.following} 分</span>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}
