import { AreaChart } from '@/components/ui/area-chart'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SinceLastVisitCardProps extends CardTileProps {
  title?: string
  /** 上次访问时间文字，如 "昨天 18:40" */
  lastVisitTime: string
  /** 趋势序列数据 */
  data: { label: string; value: number }[]
  /** 与 data 中某项 label 对应的上次访问标注点 */
  lastVisitPoint: string
  /** 增量事件摘要标签 */
  highlights?: { label: string; hue?: Hue }[]
  hue?: Hue
  tone?: TileTone
}

export function SinceLastVisitCard({
  title = '上次访问至今',
  lastVisitTime,
  data,
  lastVisitPoint,
  highlights = [],
  hue = 'periwinkle',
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
          <span className="font-glaze-display text-[17px] font-semibold" style={{ color: theme.ink }}>
            {title}
          </span>
          <span className="text-[12px]" style={{ color: theme.soft }}>
            上次 {lastVisitTime}
          </span>
        </div>
        {highlights.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {highlights.map((item) => (
              <HueTag key={item.label} hue={item.hue ?? hue} size="xs">
                {item.label}
              </HueTag>
            ))}
          </div>
        )}
      </div>

      <AreaChart
        data={data}
        xKey="label"
        tone={tone}
        series={[{ dataKey: 'value', label: '活跃请求', hue }]}
        annotations={[{ x: lastVisitPoint, label: '上次访问', hue }]}
        showGrid={false}
        className="h-30"
      />
    </Tile>
  )
}
