import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { rebaseSeries, trendColors } from '@/lib/finance'
import { TILE_THEMES, type MarketTrend } from '@/lib/tokens'

export interface QuoteCardProps extends CardTileProps {
  /** Ticker or currency pair (monospace, e.g. `NVDA`, `000001.SH`, `USD / CNY`) */
  symbol: string
  /** Instrument name (e.g. SSE Composite, NVIDIA; can be omitted for FX pairs) */
  name?: string
  /** Formatted last price or index level */
  price: string
  /** Formatted change in price or points (e.g. `+20.56`) */
  change?: string
  /** Formatted percent change (e.g. `+1.24%`), shown in the top-right pill */
  changePct: string
  /** Price direction (mapped to red-up/green-down via TREND_HUES) */
  trend: MarketTrend
  /** Optional intraday series; renders an adaptive sparkline when passed */
  points?: number[]
  /** Intraday sparkline style: line (stocks) / area (indices) */
  sparkVariant?: 'line' | 'area'
  /** Trading status tag (e.g. trading / closed) */
  marketStatus?: string
  /** Period high price or level */
  high?: string
  /** Period low price or level */
  low?: string
  /** Range text at the bottom (e.g. `24h 7.19 – 7.23`, shown when high/low are not passed) */
  range?: string
}

export function QuoteCard({
  symbol,
  name,
  price,
  change,
  changePct,
  trend,
  points,
  sparkVariant = 'line',
  marketStatus,
  high,
  low,
  range,
  size = 's',
  tone = 'white',
  className,
  ...props
}: QuoteCardProps) {
  const theme = TILE_THEMES[tone]
  const colors = trendColors(trend, theme)
  const hasSpark = Boolean(points && points.length > 0)
  const { data, base } = hasSpark ? rebaseSeries(points!) : { data: [], base: 0 }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="quote-card"
      className={cn('gap-2', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-glaze-mono text-sm font-semibold">{symbol}</span>
            {marketStatus && (
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-xs leading-4.5 font-medium whitespace-nowrap"
                style={{ backgroundColor: theme.track, color: theme.soft }}
              >
                {marketStatus}
              </span>
            )}
          </div>
          {name && (
            <div className="mt-0.5 truncate text-xs" style={{ color: theme.soft }}>
              {name}
            </div>
          )}
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium whitespace-nowrap tabular-nums"
          style={{ backgroundColor: colors.pillBg, color: colors.ink }}
        >
          <bdi dir="ltr">{changePct}</bdi>
        </span>
      </div>

      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
          {price}
        </span>
        {change && (
          <span
            className="shrink-0 font-glaze-mono text-xs font-medium whitespace-nowrap tabular-nums"
            style={{ color: colors.ink }}
          >
            <bdi dir="ltr">{change}</bdi>
          </span>
        )}
      </div>

      {hasSpark && (
        <SparkChart
          data={data}
          variant={sparkVariant}
          color={colors.line}
          label={name ?? symbol}
          tone={tone}
          valueFormatter={(v) => (Number(v) + base).toFixed(2)}
          className={high || low ? 'h-9' : 'h-10'}
        />
      )}

      {(high || low) ? (
        <div
          className="flex items-center justify-between gap-2 font-glaze-mono text-xs tabular-nums"
          style={{ color: theme.soft }}
        >
          {high && <span className="truncate">高 {high}</span>}
          {low && <span className="truncate">低 {low}</span>}
        </div>
      ) : range ? (
        <span className="truncate text-xs tabular-nums" style={{ color: theme.soft }}>
          {range}
        </span>
      ) : null}
    </Tile>
  )
}
