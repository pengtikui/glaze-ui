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

export interface StockQuoteCardProps {
  /** Ticker / security code, rendered in mono (e.g. `600519`, `00700`, `NVDA`). */
  symbol: string
  name: string
  /** Pre-formatted last price. */
  price: string
  /** Pre-formatted signed change amount (e.g. `+20.56`). */
  change: string
  /** Pre-formatted signed change percent (e.g. `+1.24%`), shown in the pill. */
  changePct: string
  /** Rising = mint, falling = coral, flat = neutral. */
  trend: 'up' | 'down' | 'flat'
  /** Intraday price series; the sparkline is auto-scaled to its min / max. */
  points: number[]
  /** Trading session label (e.g. `交易中` / `已收盘`). */
  marketStatus?: string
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

/** Shift a price series so the sparkline spans its own range instead of starting at 0. */
function rebase(points: number[]) {
  if (points.length === 0) return { data: points, base: 0 }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const base = min - ((max - min) * 0.18 || Math.abs(min) * 0.01 || 1)
  return { data: points.map((p) => p - base), base }
}

export function StockQuoteCard({
  symbol,
  name,
  price,
  change,
  changePct,
  trend,
  points,
  marketStatus,
  tone = 'white',
}: StockQuoteCardProps) {
  const theme = TILE_THEMES[tone]
  const colors = trendColors(trend, theme)
  const { data, base } = rebase(points)

  return (
    <Tile size="s" tone={tone}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-glaze-mono text-[13px] font-bold">{symbol}</span>
            {marketStatus && (
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[10px] leading-3.5 font-bold whitespace-nowrap"
                style={{ backgroundColor: theme.track, color: theme.soft }}
              >
                {marketStatus}
              </span>
            )}
          </div>
          <div className="mt-0.5 truncate text-[12px]" style={{ color: theme.soft }}>
            {name}
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[11px] font-bold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: colors.pillBg, color: colors.ink }}
        >
          {changePct}
        </span>
      </div>

      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.03em] tabular-nums">
          {price}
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
        variant="line"
        color={colors.line}
        label={name}
        valueFormatter={(v) =>
          (Number(v) + base).toLocaleString('zh-CN', { maximumFractionDigits: 3 })
        }
        tone={tone}
        height={38}
      />
    </Tile>
  )
}
