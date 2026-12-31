import * as React from 'react'
import { cn } from 'cn'
import { RadarChart, type RadarSeries } from '@/components/ui/radar-chart'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface MultiRadarCompareCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Line under the heading; omit to hide it */
  subtitle?: string
  /** Chart rows, one per axis of the radar */
  data: readonly object[]
  /** Field of `data` that names each axis */
  angleKey: string
  /** Shapes drawn on the radar, one per compared item */
  series: RadarSeries[]
  /** Card background */
  tone?: TileTone
}

export function MultiRadarCompareCard({
  title,
  subtitle,
  data,
  angleKey,
  series,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: MultiRadarCompareCardProps) {
  const theme = TILE_THEMES[tone]
  const [gridType, setGridType] = React.useState<'polygon' | 'circle'>('polygon')

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="multi-radar-compare-card" {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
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
          value={gridType}
          onValueChange={setGridType}
          options={[
            { value: 'polygon', label: '多边形' },
            { value: 'circle', label: '同心圆' },
          ]}
        />
      </div>
      <div className="min-h-68 flex-1 w-full">
        <RadarChart
          data={data}
          angleKey={angleKey}
          series={series}
          gridType={gridType}
          showLegend
          tone={tone}
          className="h-[307px]"
        />
      </div>
    </Tile>
  )
}
