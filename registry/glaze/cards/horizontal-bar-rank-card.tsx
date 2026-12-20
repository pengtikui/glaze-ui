import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface HorizontalBarRankCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 右侧副标题 */
  subtitle?: string
  /** 排行数据源 */
  data: readonly object[]
  /** 类目字段键名 */
  categoryKey: string
  /** 数值字段键名 */
  valueKey: string
  /** 数值显示名称 */
  valueLabel?: string
  /** 数值单位 */
  unit?: string
  /** 条形图色系 */
  hue?: Hue
}

export function HorizontalBarRankCard({
  title,
  subtitle,
  data,
  categoryKey,
  valueKey,
  valueLabel = '数值',
  unit,
  hue = 'periwinkle',
  tone = 'white',
  size = 'w',
  className,
  ...props
}: HorizontalBarRankCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2 pb-4', className)} data-slot="horizontal-bar-rank-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-[17px] font-bold">{title}</span>
        {subtitle && (
          <span className="shrink-0 text-[12px] whitespace-nowrap" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>
      <div className="min-h-32 flex-1 w-full">
        <BarChart
          data={data}
          xKey={categoryKey}
          orientation="horizontal"
          series={[{ dataKey: valueKey, label: valueLabel, hue, unit }]}
          showGrid
          showXAxis={false}
          showYAxis
          barSize={14}
          tone={tone}
          className="h-33"
        />
      </div>
    </Tile>
  )
}
