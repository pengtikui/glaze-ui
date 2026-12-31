import * as React from 'react'
import { cn } from 'cn'
import { AreaChart, type AreaSeries } from '@/components/ui/area-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface AreaTrendCardProps extends CardTileProps<'s' | 'w' | 'l'> {
  /** Card title */
  title: string
  /** Current value or summary text on the right */
  summary?: string
  /** Structured multi-series data (used with xKey and series) */
  data?: readonly object[]
  /** Field of `data` read for the X axis */
  xKey?: string
  /** Area series definitions */
  series?: AreaSeries[]
  /** Whether series are stacked */
  stacked?: boolean
  /** Whether to show the legend (on by default for multiple series) */
  showLegend?: boolean
  /** Shorthand single-series values (used when data/series are not passed) */
  points?: number[]
  /** Shorthand single-series x-axis ticks */
  axisLabels?: string[]
  /** Shorthand single-series hue */
  hue?: Hue
}

export function AreaTrendCard({
  title,
  summary,
  data,
  xKey = 'idx',
  series,
  stacked = false,
  showLegend,
  points,
  axisLabels,
  hue = 'accent',
  size = 'w',
  tone = 'white',
  className,
  ...props
}: AreaTrendCardProps) {
  const theme = TILE_THEMES[tone]
  const isMulti = Boolean(data && series && series.length > 0)

  const chartData = React.useMemo(() => {
    if (isMulti) return data!
    return (points ?? []).map((v, i) => ({ idx: `#${i + 1}`, value: v }))
  }, [isMulti, data, points])

  const resolvedSeries: AreaSeries[] = React.useMemo(() => {
    if (isMulti) return series!
    return [
      {
        dataKey: 'value',
        label: title,
        color: theme.dark ? HUE_PALETTES[hue][300] : HUE_PALETTES[hue][500],
        strokeWidth: 2.5,
        fillOpacity: 0.2,
      },
    ]
  }, [isMulti, series, title, hue, theme.dark])

  const legendVisible = showLegend ?? (isMulti && resolvedSeries.length > 1)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="area-trend-card"
      className={cn('justify-between gap-2 pb-4.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        {summary && (
          <span
            className={cn(
              'shrink-0 whitespace-nowrap tabular-nums',
              isMulti ? 'font-glaze-display text-base font-semibold' : 'text-sm',
            )}
            style={{ color: isMulti ? theme.ink : theme.soft }}
          >
            {summary}
          </span>
        )}
      </div>

      <div className={cn('relative w-full flex-1', isMulti ? 'min-h-37.5' : 'min-h-23')}>
        <AreaChart
          data={chartData}
          xKey={xKey}
          series={resolvedSeries}
          stacked={stacked}
          showLegend={legendVisible}
          showGrid={!isMulti}
          showXAxis={isMulti}
          showYAxis={false}
          tone={tone}
          margin={isMulti ? undefined : { top: 6, right: 4, bottom: 2, left: 4 }}
          className="absolute inset-0 h-full"
        />
      </div>

      {!isMulti && axisLabels && axisLabels.length > 0 && (
        <div dir="ltr" className="flex justify-between text-xs" style={{ color: theme.soft }}>
          {axisLabels.map((lbl, i) => (
            <span key={i}>{lbl}</span>
          ))}
        </div>
      )}
    </Tile>
  )
}
