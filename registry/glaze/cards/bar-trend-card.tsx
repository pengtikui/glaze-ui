import * as React from 'react'
import { cn } from 'cn'
import { BarChart, type BarSeries } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface BarTrendItem {
  /** 柱项标签 */
  label: string
  /** 数值 */
  value: number
  /** 是否高亮该柱 */
  highlight?: boolean
}

export interface BarTrendCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 顶部汇总大数字 */
  totalValue: string | number
  /** 数值单位 */
  unit?: string
  /** 多序列结构化数据（堆叠/分组柱状图） */
  data?: readonly object[]
  /** X 轴字段键名（默认 `label`） */
  xKey?: string
  /** 柱状序列定义（不传则使用 bars 单序列） */
  series?: BarSeries[]
  /** 是否堆叠展示 */
  stacked?: boolean
  /** 快捷单序列柱项列表 */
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
