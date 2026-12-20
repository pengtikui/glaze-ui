import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { ScatterChart, type ScatterSeries } from '@/components/ui/scatter-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface ScatterBubbleCardProps extends CardTileProps {
  title: string
  subtitle?: string
  badge?: string
  badgeHue?: Hue
  series: ScatterSeries[]
  xKey: string
  yKey: string
  zKey?: string
  xLabel?: string
  yLabel?: string
  xUnit?: string
  yUnit?: string
  tone?: TileTone
}

export function ScatterBubbleCard({
  title,
  subtitle,
  badge,
  badgeHue = 'aqua',
  series,
  xKey,
  yKey,
  zKey,
  xLabel,
  yLabel,
  xUnit,
  yUnit,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: ScatterBubbleCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="scatter-bubble-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate font-glaze-display text-[22px] font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 truncate text-[14px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>
        {badge && (
          <HueTag hue={badgeHue} size="sm" className="shrink-0">
            {badge}
          </HueTag>
        )}
      </div>
      <div className="min-h-68 flex-1 w-full">
        <ScatterChart
          series={series}
          xKey={xKey}
          yKey={yKey}
          zKey={zKey}
          xLabel={xLabel}
          yLabel={yLabel}
          xUnit={xUnit}
          yUnit={yUnit}
          tone={tone}
          className="h-75.5"
        />
      </div>
    </Tile>
  )
}
