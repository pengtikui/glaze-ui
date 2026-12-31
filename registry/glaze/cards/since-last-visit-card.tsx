import { AreaChart } from '@/components/ui/area-chart'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SinceLastVisitCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Last visit time text, e.g. "Yesterday 18:40" */
  lastVisitTime: string
  /** Trend series data */
  data: { label: string; value: number }[]
  /** Last-visit marker matching a `label` in data */
  lastVisitPoint: string
  /** Summary tag of new events */
  highlights?: { label: string; hue?: Hue }[]
  /** Color of the chart, the last-visit marker and tags without their own hue */
  hue?: Hue
  /** Card background */
  tone?: TileTone
}

export function SinceLastVisitCard({
  title = '上次访问至今',
  lastVisitTime,
  data,
  lastVisitPoint,
  highlights = [],
  hue = 'accent',
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SinceLastVisitCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2.5', className)} data-slot="since-last-visit-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="font-glaze-display text-base font-semibold" style={{ color: theme.ink }}>
            {title}
          </span>
          <span className="text-xs" style={{ color: theme.soft }}>
            上次 {lastVisitTime}
          </span>
        </div>
        {highlights.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {highlights.map((item) => (
              <HueTag key={item.label} hue={item.hue ?? hue} size="xs">
                <bdi dir="ltr">{item.label}</bdi>
              </HueTag>
            ))}
          </div>
        )}
      </div>

      <div className="relative min-h-30 w-full flex-1">
        <AreaChart
          data={data}
          xKey="label"
          tone={tone}
          series={[{ dataKey: 'value', label: '活跃请求', hue }]}
          annotations={[{ x: lastVisitPoint, label: '上次访问', hue }]}
          showGrid={false}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
