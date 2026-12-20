import { cn } from 'cn'
import { LineChart, type LineSeries } from '@/components/ui/line-chart'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface LineTrendLegend {
  /** 序列名称 */
  name: string
  /** 当前数值 */
  current: string
  /** 序列色系 */
  hue: Hue
}

export interface LineTrendCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 当前主数值（目标线模式常用） */
  currentValue?: string
  /** 结构化数据数组 */
  data: readonly object[]
  /** X 轴字段键名 */
  xKey: string
  /** 折线序列配置（支持实线/虚线多序列对比） */
  series: LineSeries[]
  /** 可选右上角自定义图例与现值列表（双线对比模式） */
  legends?: LineTrendLegend[]
  /** 可选水平目标参考线数值 */
  targetValue?: number
  /** 目标参考线标签 */
  targetLabel?: string
  /** 达标语义状态 */
  status?: Status
  /** 状态胶囊文案 */
  statusLabel?: string
  /** 是否显示数据点 */
  showDots?: boolean
  /** 是否显示 Y 轴 */
  showYAxis?: boolean
}

export function LineTrendCard({
  title,
  currentValue,
  data,
  xKey,
  series,
  legends,
  targetValue,
  targetLabel = '目标线',
  status = 'normal',
  statusLabel,
  showDots,
  showYAxis,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: LineTrendCardProps) {
  const theme = TILE_THEMES[tone]
  const hasTarget = targetValue !== undefined

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="line-trend-card"
      className={cn('justify-between gap-2 pb-4.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-[17px] font-bold">{title}</span>
          {currentValue && (
            <span
              className="shrink-0 font-glaze-display text-[17px] font-semibold tabular-nums"
              style={{ color: theme.accent }}
            >
              {currentValue}
            </span>
          )}
        </div>

        {statusLabel ? (
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        ) : legends && legends.length > 0 ? (
          <div className="flex flex-wrap items-center gap-3.5 text-[12px]">
            {legends.map((lg) => (
              <span key={lg.name} className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: HUE_PALETTES[lg.hue][500] }}
                />
                <span style={{ color: theme.soft }}>{lg.name}</span>
                <strong className="font-glaze-display tabular-nums">{lg.current}</strong>
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className={cn('flex-1 w-full', hasTarget ? 'min-h-28' : 'min-h-24')}>
        <LineChart
          data={data}
          xKey={xKey}
          series={series}
          showGrid
          showDots={showDots ?? hasTarget}
          showXAxis={hasTarget}
          showYAxis={showYAxis ?? hasTarget}
          referenceLine={
            hasTarget
              ? { y: targetValue, label: targetLabel, color: 'var(--glaze-coral-500)' }
              : undefined
          }
          tone={tone}
          margin={hasTarget ? undefined : { top: 8, right: 6, bottom: 2, left: 6 }}
          className={hasTarget ? 'h-30.5' : 'h-24'}
        />
      </div>
    </Tile>
  )
}
