import * as React from 'react'
import { cn } from 'cn'
import { BarChart, type BarSeries } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface BarTrendItem {
  /** Bar label */
  label: string
  /** Value */
  value: number
  /** Whether this bar is highlighted */
  highlight?: boolean
}

export interface BarTrendCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Headline summary number */
  totalValue: string | number
  /** Value unit */
  unit?: string
  /** Structured multi-series data (stacked or grouped bars) */
  data?: readonly object[]
  /** X-axis field key (default `label`) */
  xKey?: string
  /** Bar series definitions (falls back to the single `bars` series) */
  series?: BarSeries[]
  /** Whether series are stacked */
  stacked?: boolean
  /** Shorthand single-series bars */
  bars?: BarTrendItem[]
}

export function BarTrendCard({
  title,
  totalValue,
  unit,
  data,
  xKey = 'label',
  series,
  stacked = false,
  bars,
  size = 't',
  tone = 'peach',
  className,
  ...props
}: BarTrendCardProps) {
  const theme = TILE_THEMES[tone]
  const isMulti = Boolean(data && series && series.length > 0)

  const chartData = React.useMemo(() => {
    if (isMulti) return data!
    return bars ?? []
  }, [isMulti, data, bars])

  const resolvedSeries: BarSeries[] = React.useMemo(() => {
    if (isMulti) return series!
    return [
      {
        dataKey: 'value',
        label: title,
        color: theme.accent,
        mutedColor: theme.track,
        unit,
      },
    ]
  }, [isMulti, series, title, theme.accent, theme.track, unit])

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="bar-trend-card"
      className={cn('justify-start gap-3', className)}
      {...props}
    >
      <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
        {title}
      </span>

      <span className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-[48px] leading-[50px] font-bold tracking-[-0.03em] tabular-nums">
          {totalValue}
        </span>
        {unit && (
          <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
            {unit}
          </span>
        )}
      </span>

      <div className={cn('flex-1 w-full', isMulti ? 'min-h-56' : 'min-h-48')}>
        <BarChart
          data={chartData}
          xKey={xKey}
          series={resolvedSeries}
          highlightKey={isMulti ? undefined : 'highlight'}
          stacked={stacked}
          showLegend={isMulti && resolvedSeries.length > 1}
          showGrid={isMulti}
          showXAxis
          showYAxis={false}
          barSize={isMulti ? 18 : undefined}
          barCategoryGap={isMulti ? undefined : '18%'}
          radius={isMulti ? undefined : [8, 8, 4, 4]}
          margin={isMulti ? undefined : { top: 6, right: 2, bottom: 0, left: 2 }}
          tone={tone}
          className={isMulti ? 'h-65.5' : 'h-full'}
        />
      </div>
    </Tile>
  )
}
