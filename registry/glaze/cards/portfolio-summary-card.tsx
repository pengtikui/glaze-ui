import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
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

export interface PortfolioSummaryPeriod {
  id: string
  /** Short segmented-control label (e.g. `日` / `周` / `月` / `年`). */
  label: string
  /** Pre-formatted total assets at the end of the period, without currency sign. */
  total: string
  /** Pre-formatted signed profit & loss for the period (e.g. `+12,480.36`). */
  pnl: string
  /** Pre-formatted signed return (e.g. `+0.98%`). */
  pnlPct: string
  /** Rising = mint, falling = coral, flat = neutral. */
  trend: 'up' | 'down' | 'flat'
  /** Net asset value series for the period; the chart is auto-scaled to its min / max. */
  points: number[]
  /** Caption after the P&L figures (e.g. `今日盈亏`). */
  pnlLabel?: string
}

export interface PortfolioSummaryStat {
  label: string
  value: string
}

export interface PortfolioSummaryCardProps {
  title: string
  periods: PortfolioSummaryPeriod[]
  /** `id` of the initially selected period; defaults to the first one. */
  defaultPeriod?: string
  /** Currency sign shown before the total. */
  currency?: string
  /** Up to two period-independent sub stats (e.g. 持仓市值 / 可用资金). */
  stats?: PortfolioSummaryStat[]
  /** Fired when the user switches period. */
  onPeriodChange?: (id: string) => void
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

/** Shift a value series so the chart spans its own range instead of starting at 0. */
function rebase(points: number[]) {
  if (points.length === 0) return { data: points, base: 0 }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const base = min - ((max - min) * 0.18 || Math.abs(min) * 0.01 || 1)
  return { data: points.map((p) => p - base), base }
}

export function PortfolioSummaryCard({
  title,
  periods,
  defaultPeriod,
  currency = '¥',
  stats,
  onPeriodChange,
  tone = 'white',
}: PortfolioSummaryCardProps) {
  const theme = TILE_THEMES[tone]
  const [periodId, setPeriodId] = React.useState(defaultPeriod ?? periods[0]?.id ?? '')
  const current = periods.find((p) => p.id === periodId) ?? periods[0]

  if (!current) return null

  const colors = trendColors(current.trend, theme)
  const { data, base } = rebase(current.points)

  return (
    <Tile size="w" tone={tone} className="flex-row gap-5 max-sm:flex-col">
      <div className="flex min-w-0 flex-col justify-between gap-2.5 sm:w-[44%] sm:shrink-0">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {title}
        </span>

        <div className="flex min-w-0 items-baseline gap-1">
          <span className="shrink-0 text-[16px] font-bold" style={{ color: theme.soft }}>
            {currency}
          </span>
          <span className="truncate font-glaze-display text-[32px] leading-9 font-extrabold tracking-[-0.03em] tabular-nums">
            {current.total}
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[11px] font-bold whitespace-nowrap tabular-nums"
            style={{ backgroundColor: colors.pillBg, color: colors.ink }}
          >
            {current.pnl}
          </span>
          <span
            className="shrink-0 font-glaze-mono text-[12px] font-bold whitespace-nowrap tabular-nums"
            style={{ color: colors.ink }}
          >
            {current.pnlPct}
          </span>
          {current.pnlLabel && (
            <span className="truncate text-[11px]" style={{ color: theme.soft }}>
              {current.pnlLabel}
            </span>
          )}
        </div>

        {stats && stats.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {stats.slice(0, 2).map((s) => (
              <div key={s.label} className="min-w-0">
                <div className="truncate text-[11px]" style={{ color: theme.soft }}>
                  {s.label}
                </div>
                <div className="truncate font-glaze-display text-[13px] font-bold tabular-nums">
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
            ariaLabel="统计周期"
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
        <SparkChart
          data={data}
          variant="area"
          color={colors.line}
          label={title}
          valueFormatter={(v) =>
            `${currency}${(Number(v) + base).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`
          }
          tone={tone}
          height={96}
        />
      </div>
    </Tile>
  )
}
