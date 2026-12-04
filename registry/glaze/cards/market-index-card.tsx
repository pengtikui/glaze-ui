import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type TileTheme,
  type TileTone,
  alpha,
  glass,
} from '@/lib/tokens'

type Trend = 'up' | 'down' | 'flat'

export interface MarketIndexCardProps {
  /** Index name (e.g. `上证指数`). */
  name: string
  /** Index code, rendered in mono (e.g. `000001.SH`). */
  code: string
  /** Pre-formatted index level. */
  value: string
  /** Pre-formatted signed point change (e.g. `+18.42`). */
  change: string
  /** Pre-formatted signed change percent (e.g. `+0.58%`), shown in the pill. */
  changePct: string
  /** Rising = mint, falling = coral, flat = neutral. */
  trend: 'up' | 'down' | 'flat'
  /** Intraday index series; the area sparkline is auto-scaled to its min / max. */
  points: number[]
  /** Pre-formatted session high. */
  high: string
  /** Pre-formatted session low. */
  low: string
  tone?: TileTone
}

function trendColors(trend: Trend, theme: TileTheme) {
  const token =
    SEMANTIC_TOKENS[trend === 'up' ? 'normal' : trend === 'down' ? 'error' : 'disabled']
  const hue = trend === 'up' ? HUE_PALETTES.mint : trend === 'down' ? HUE_PALETTES.coral : null
  return {
    line: hue ? hue[500] : theme.dark ? theme.mutedBar : token.dot,
    ink: theme.dark ? (hue ? hue[300] : theme.soft) : token.ink,
    pillBg: theme.dark
      ? alpha(theme.ink, 14)
      : theme.id === 'white'
        ? token.pillBg
        : glass(0.7),
  }
}

/** Shift an index series so the sparkline spans its own range instead of starting at 0. */
function rebase(points: number[]) {
  if (points.length === 0) return { data: points, base: 0 }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const base = min - ((max - min) * 0.18 || Math.abs(min) * 0.01 || 1)
  return { data: points.map((p) => p - base), base }
}

export function MarketIndexCard({
  name,
  code,
  value,
  change,
  changePct,
  trend,
  points,
  high,
  low,
  tone = 'white',
}: MarketIndexCardProps) {
  const theme = TILE_THEMES[tone]
  const colors = trendColors(trend, theme)
  const { data, base } = rebase(points)

  return (
    <Tile size="s" tone={tone} className="gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-1.5">
          <span className="truncate text-[14px] font-semibold">{name}</span>
          <span
            className="shrink-0 font-glaze-mono text-[10px] font-semibold whitespace-nowrap"
            style={{ color: theme.soft }}
          >
            {code}
          </span>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[11px] font-bold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: colors.pillBg, color: colors.ink }}
        >
          {changePct}
        </span>
      </div>

      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-glaze-display text-[32px] leading-9 font-extrabold tracking-[-0.03em] tabular-nums">
          {value}
        </span>
        <span
          className="shrink-0 font-glaze-mono text-[12px] font-bold whitespace-nowrap tabular-nums"
          style={{ color: colors.ink }}
        >
          {change}
        </span>
      </div>

      <SparkChart
        data={data}
        variant="area"
        color={colors.line}
        label={name}
        valueFormatter={(v) =>
          (Number(v) + base).toLocaleString('zh-CN', { maximumFractionDigits: 2 })
        }
        strokeWidth={2}
        tone={tone}
        height={34}
      />

      <div
        className="flex items-center justify-between gap-3 text-[11px] whitespace-nowrap"
        style={{ color: theme.soft }}
      >
        <span className="flex min-w-0 items-baseline gap-1.5">
          最高
          <span
            className="truncate font-glaze-mono font-bold tabular-nums"
            style={{ color: theme.ink }}
          >
            {high}
          </span>
        </span>
        <span className="flex min-w-0 items-baseline gap-1.5">
          最低
          <span
            className="truncate font-glaze-mono font-bold tabular-nums"
            style={{ color: theme.ink }}
          >
            {low}
          </span>
        </span>
      </div>
    </Tile>
  )
}
