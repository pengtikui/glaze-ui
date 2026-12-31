import * as React from 'react'
import { cn } from 'cn'
import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'
import { LineChart } from '@/components/ui/line-chart'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'

export interface AnalyticsSummaryItem {
  label: string
  value: string
  delta: string
  status?: Status
}

export interface InteractiveAnalyticsCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Line under the title; omit to hide it */
  subtitle?: string
  /** Summary figures above the chart; only the first three are shown */
  summaries: AnalyticsSummaryItem[]
  /** Chart rows, one object per point on the x axis */
  data: readonly object[]
  /** Field of each data row used for the x axis */
  xKey: string
  /** Data fields to plot, with their legend labels and colors */
  series: { dataKey: string; label: string; hue?: Hue; color?: string; unit?: string }[]
  /** Horizontal line drawn at value y; omit to hide it */
  referenceLine?: { y: number; label?: string }
  /** Card background */
  tone?: TileTone
}

export function InteractiveAnalyticsCard({
  title,
  subtitle,
  summaries,
  data,
  xKey,
  series,
  referenceLine,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: InteractiveAnalyticsCardProps) {
  const theme = TILE_THEMES[tone]
  const [chartType, setChartType] = React.useState<'area' | 'line' | 'bar'>('area')

  return (
    <Tile size={size} tone={tone} className={cn('@container gap-5', className)} data-slot="interactive-analytics-card" {...props}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-glaze-display text-xl font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-sm" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>
        <SegmentedControl
          size="sm"
          value={chartType}
          onValueChange={setChartType}
          options={[
            { value: 'area', label: '面积图' },
            { value: 'line', label: '折线图' },
            { value: 'bar', label: '柱状图' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 @lg:grid-cols-3">
        {summaries.slice(0, 3).map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between gap-2 rounded-inner px-4 py-3"
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 8)
                : theme.id === 'white'
                  ? 'var(--glaze-n25)'
                  : glass(0.68),
            }}
          >
            <div>
              <div className="text-xs" style={{ color: theme.soft }}>
                {s.label}
              </div>
              <div className="mt-0.5 font-glaze-display text-xl leading-7 font-semibold">
                {s.value}
              </div>
            </div>
            <StatusPill status={s.status ?? 'normal'} showDot={false} size="sm">{s.delta}</StatusPill>
          </div>
        ))}
      </div>

      <div className="w-full">
        {chartType === 'area' && (
          <AreaChart
            data={data}
            xKey={xKey}
            series={series}
            showYAxis
            showLegend
            referenceLine={referenceLine}
            tone={tone}
            className="h-73"
          />
        )}
        {chartType === 'line' && (
          <LineChart
            data={data}
            xKey={xKey}
            series={series}
            showYAxis
            showLegend
            showDots
            referenceLine={referenceLine}
            tone={tone}
            className="h-73"
          />
        )}
        {chartType === 'bar' && (
          <BarChart
            data={data}
            xKey={xKey}
            series={series}
            showYAxis
            showLegend
            referenceLine={referenceLine ? { value: referenceLine.y, label: referenceLine.label } : undefined}
            tone={tone}
            className="h-73"
          />
        )}
      </div>
    </Tile>
  )
}
