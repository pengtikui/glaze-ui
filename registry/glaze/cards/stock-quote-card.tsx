import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'
import {
  SEMANTIC_TOKENS,
  TILE_THEMES,
  TREND_HUES,
  TREND_STATUS,
  type TileTheme,
  type TileTone,
  alpha,
  glass,
  type MarketTrend,
} from '@/lib/tokens'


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
  /** Coloured through `TREND_HUES` (red up, green down by default); flat is neutral. */
  trend: 'up' | 'down' | 'flat'
  /** Intraday price series; the sparkline is auto-scaled to its min / max. */
  points: number[]
  /** Trading session label (e.g. `交易中` / `已收盘`). */
  marketStatus?: string
  tone?: TileTone
}

function trendColors(trend: MarketTrend, theme: TileTheme) {
  const token = SEMANTIC_TOKENS[TREND_STATUS[trend]]
  const hue = trend === 'flat' ? null : TREND_HUES[trend]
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
            <span className="truncate font-glaze-mono text-[14px] font-bold">{symbol}</span>
            {marketStatus && (
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[12px] leading-4.5 font-semibold whitespace-nowrap"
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
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: colors.pillBg, color: colors.ink }}
        >
          {changePct}
        </span>
      </div>

      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-glaze-display text-[32px] leading-10 font-bold tracking-[-0.03em] tabular-nums">
          {price}
        </span>
        <span
          className="shrink-0 font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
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
        className="h-9.5"
      />
    </Tile>
  )
}
