import * as React from 'react'
import { cn } from 'cn'
import { AreaChart, type AreaSeries } from '@/components/ui/area-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface AreaTrendCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Current value or summary text on the right */
  summary?: string
  /** Structured multi-series data (used with xKey and series) */
  data?: readonly object[]
  /** X-axis field key (default `label`) */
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
  hue = 'periwinkle',
  size = 'w',
  tone = 'white',
  className,
  ...props
}: AreaTrendCardProps) {
  const theme = TILE_THEMES[tone]
  const isMulti = Boolean(data && series && series.length > 0)

  const chartData = React.useMemo(() => {
    if (isMulti) return data!
    const src = points ?? [18, 20, 14, 22, 34, 30, 16, 26, 56, 48, 38, 58, 88, 82, 64, 70, 74, 72]
    return src.map((v, i) => ({ idx: `#${i + 1}`, value: v }))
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
        <span className="truncate text-[17px] font-bold">{title}</span>
        {summary && (
          <span
            className={cn(
              'shrink-0 whitespace-nowrap tabular-nums',
              isMulti ? 'font-glaze-display text-[17px] font-semibold' : 'text-[14px]',
            )}
            style={{ color: isMulti ? theme.ink : theme.soft }}
          >
            {summary}
          </span>
        )}
      </div>

      <div className={cn('flex-1 w-full', isMulti ? 'min-h-30' : 'min-h-23')}>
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
          className={isMulti ? 'h-37.5' : 'h-full'}
        />
      </div>

      {!isMulti && axisLabels && axisLabels.length > 0 && (
        <div className="flex justify-between text-[12px]" style={{ color: theme.soft }}>
          {axisLabels.map((lbl, i) => (
            <span key={i}>{lbl}</span>
          ))}
        </div>
      )}
    </Tile>
  )
}
