import { cn } from 'cn'
import { Tile } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type TileTheme, type TileTone, alpha } from '@/lib/tokens'

export interface SectorHeatmapItem {
  name: string
  /** Change in percent, signed (e.g. `2.36` → `+2.36%`). */
  changePct: number
  /** Relative size; `2` or more makes the cell span two columns. */
  weight?: number
}

export interface SectorHeatmapCardProps {
  title: string
  /** Cells flow into a 6-column grid; 12 column units (two rows) fit the default height. */
  sectors: SectorHeatmapItem[]
  /** |changePct| at which the cell colour is fully saturated. */
  maxPct?: number
  tone?: TileTone
}

const MIN_ALPHA = 12
const MAX_ALPHA = 60

/** Mint for gains, coral for losses; intensity scales with |pct| / maxPct. */
function cellColor(pct: number, maxPct: number, theme: TileTheme) {
  if (pct === 0 || maxPct <= 0) return theme.track
  const ratio = Math.min(1, Math.abs(pct) / maxPct)
  const hue = pct > 0 ? HUE_PALETTES.mint : HUE_PALETTES.coral
  return alpha(hue[500], Math.round(MIN_ALPHA + (MAX_ALPHA - MIN_ALPHA) * ratio))
}

function formatPct(pct: number) {
  return `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`
}

export function SectorHeatmapCard({
  title,
  sectors,
  maxPct = 3,
  tone = 'white',
}: SectorHeatmapCardProps) {
  const theme = TILE_THEMES[tone]
  const legend = [-maxPct, -maxPct / 2, 0, maxPct / 2, maxPct]

  return (
    <Tile size="w" tone={tone} className="justify-start gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-glaze-display text-[17px] font-extrabold">{title}</span>
        <span
          className="flex shrink-0 items-center gap-1 text-[11px] font-medium whitespace-nowrap"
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

      <div className="grid flex-1 grid-flow-dense auto-rows-fr grid-cols-3 gap-1.5 sm:grid-cols-6">
        {sectors.map((s) => (
          <div
            key={s.name}
            className={cn(
              'flex min-h-12 min-w-0 flex-col justify-between gap-1 rounded-control px-2.5 py-2',
              (s.weight ?? 1) >= 2 && 'col-span-2',
            )}
            style={{ backgroundColor: cellColor(s.changePct, maxPct, theme) }}
          >
            <span className="truncate text-[12px] leading-4 font-bold">{s.name}</span>
            <span className="truncate font-glaze-mono text-[12px] leading-4 font-bold tabular-nums">
              {formatPct(s.changePct)}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
