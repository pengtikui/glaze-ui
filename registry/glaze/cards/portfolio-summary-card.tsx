import * as React from 'react'
import { cn } from 'cn'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { rebaseSeries, trendColors } from '@/lib/finance'
import {
  TILE_THEMES,
} from '@/lib/tokens'


export interface PortfolioSummaryPeriod {
  id: string
  /** Short segmented-control label (e.g. D / W / M / Y). */
  label: string
  /** Pre-formatted total assets at the end of the period, without currency sign. */
  total: string
  /** Pre-formatted signed profit & loss for the period (e.g. `+12,480.36`). */
  pnl: string
  /** Pre-formatted signed return (e.g. `+0.98%`). */
  pnlPct: string
  /** Coloured through `TREND_HUES` (red up, green down by default); flat is neutral. */
  trend: 'up' | 'down' | 'flat'
  /** Net asset value series for the period; the chart is auto-scaled to its min / max. */
  points: number[]
  /** Caption after the P&L figures (e.g. "Today's P&L"). */
  pnlLabel?: string
}

export interface PortfolioSummaryStat {
  label: string
  value: string
}

export interface PortfolioSummaryCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card, also the name of the chart */
  title: string
  /** Switchable periods with their figures and chart points */
  periods: PortfolioSummaryPeriod[]
  /** `id` of the initially selected period; defaults to the first one. */
  defaultPeriod?: string
  /** Currency sign shown before the total. */
  currency?: string
  /** Up to two period-independent sub stats (e.g. position value / available cash). */
  stats?: PortfolioSummaryStat[]
  /** Fired when the user switches period. */
  onPeriodChange?: (id: string) => void
}

export function PortfolioSummaryCard({
  title,
  periods,
  defaultPeriod,
  currency = '¥',
  stats,
  onPeriodChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: PortfolioSummaryCardProps) {
  const theme = TILE_THEMES[tone]
  const [periodId, setPeriodId] = React.useState(defaultPeriod ?? periods[0]?.id ?? '')
  const current = periods.find((p) => p.id === periodId) ?? periods[0]

  if (!current) return null

  const colors = trendColors(current.trend, theme)
  const { data, base } = rebaseSeries(current.points)

  const row = size !== 'l'

  return (
    <Tile size={size} tone={tone} className={cn('@container', className)} data-slot="portfolio-summary-card" {...props}>
      <div className={cn('flex flex-1 flex-col gap-5', row && '@sm:flex-row')}>
        <div className={cn('flex min-w-0 flex-col justify-between gap-2.5', row && '@sm:w-[44%] @sm:shrink-0')}>
          <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
            {title}
          </span>

          <div className="flex min-w-0 items-baseline gap-1">
            <span className="shrink-0 text-base font-semibold" style={{ color: theme.soft }}>
              {currency}
            </span>
            <span className="truncate font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
              {current.total}
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <span
              className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums"
              style={{ backgroundColor: colors.pillBg, color: colors.ink }}
            >
              <bdi dir="ltr">{current.pnl}</bdi>
            </span>
            <span
              className="shrink-0 text-xs font-medium whitespace-nowrap tabular-nums"
              style={{ color: colors.ink }}
            >
              <bdi dir="ltr">{current.pnlPct}</bdi>
            </span>
            {current.pnlLabel && (
              <span className="truncate text-xs" style={{ color: theme.soft }}>
                {current.pnlLabel}
              </span>
            )}
          </div>

          {stats && stats.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label} className="min-w-0">
                  <div className="truncate text-xs" style={{ color: theme.soft }}>
                    {s.label}
                  </div>
                  <div className="truncate font-glaze-display text-sm font-semibold tabular-nums">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
          {periods.length > 1 && (
            <SegmentedControl
              size="sm"
              aria-label="统计周期"
              className="self-end"
              dark={Boolean(theme.dark)}
              value={current.id}
              onValueChange={(id) => {
                setPeriodId(id)
                onPeriodChange?.(id)
              }}
              options={periods.map((p) => ({ value: p.id, label: p.label }))}
            />
          )}
          <div className="relative min-h-24 flex-1">
            <SparkChart
              data={data}
              variant="area"
              color={colors.line}
              label={title}
              valueFormatter={(v) =>
                `${currency}${(Number(v) + base).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`
              }
              tone={tone}
              className="absolute inset-0 h-full"
            />
          </div>
        </div>
      </div>
    </Tile>
  )
}
