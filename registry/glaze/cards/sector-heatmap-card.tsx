import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { formatSignedPct } from '@/lib/finance'
import { TILE_THEMES, TREND_HUES, type TileTheme, type TileTone, alpha } from '@/lib/tokens'

export interface SectorHeatmapItem {
  name: string
  /** Change in percent, signed (e.g. `2.36` → `+2.36%`). */
  changePct: number
  /** Relative size; `2` or more makes the cell span two columns. */
  weight?: number
}

export interface SectorHeatmapCardProps extends CardTileProps<'w' | 't' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Cells flow into a 6-column grid; 12 column units (two rows) fit the default height. */
  sectors: SectorHeatmapItem[]
  /** |changePct| at which the cell colour is fully saturated. */
  maxPct?: number
  /** Card background */
  tone?: TileTone
}

const MIN_ALPHA = 12
const MAX_ALPHA = 60

/** `TREND_HUES` up / down colours; intensity scales with |pct| / maxPct. */
function cellColor(pct: number, maxPct: number, theme: TileTheme) {
  if (pct === 0 || maxPct <= 0) return theme.track
  const ratio = Math.min(1, Math.abs(pct) / maxPct)
  const hue = pct > 0 ? TREND_HUES.up : TREND_HUES.down
  return alpha(hue[500], Math.round(MIN_ALPHA + (MAX_ALPHA - MIN_ALPHA) * ratio))
}

export function SectorHeatmapCard({
  title,
  sectors,
  maxPct = 3,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SectorHeatmapCardProps) {
  const theme = TILE_THEMES[tone]
  const legend = [-maxPct, -maxPct / 2, 0, maxPct / 2, maxPct]

  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-3', className)} data-slot="sector-heatmap-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
        <span
          className="flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap"
          style={{ color: theme.soft }}
          aria-hidden
        >
          <span>跌</span>
          {legend.map((pct, idx) => (
            <span
              key={idx}
              className="h-2.5 w-4 rounded-full"
              style={{ backgroundColor: cellColor(pct, maxPct, theme) }}
            />
          ))}
          <span>涨</span>
        </span>
      </div>

      <div className="grid flex-1 grid-flow-dense auto-rows-fr grid-cols-3 gap-1.5 @sm:grid-cols-6">
        {sectors.map((s) => (
          <div
            key={s.name}
            className={cn(
              'flex min-h-12 min-w-0 flex-col justify-between gap-1 rounded-control px-2.5 py-2',
              (s.weight ?? 1) >= 2 && 'col-span-2',
            )}
            style={{ backgroundColor: cellColor(s.changePct, maxPct, theme) }}
          >
            <span className="truncate text-xs leading-4 font-medium">{s.name}</span>
            <span className="truncate text-xs leading-4 font-medium tabular-nums">
              <bdi dir="ltr">{formatSignedPct(s.changePct)}</bdi>
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
