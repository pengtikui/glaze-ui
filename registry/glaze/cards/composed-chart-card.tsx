import { cn } from 'cn'
import { ComposedChart, type ComposedSeries } from '@/components/ui/composed-chart'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface ComposedChartHighlight {
  /** 指标名 */
  label: string
  /** 指标数值 */
  value: string
  /** 数值强调色系 */
  hue?: Hue
}

export interface ComposedChartCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 副标题（数据范围或统计口径） */
  subtitle?: string
  /** 右上角单指标变化胶囊（L 尺寸常用） */
  delta?: string
  /** 变化胶囊语义状态 */
  deltaStatus?: Status
  /** 右上角多指标摘要列表（F 尺寸常用） */
  highlights?: ComposedChartHighlight[]
  /** 组合图数据源 */
  data: readonly object[]
  /** X 轴字段键名 */
  xKey: string
  /** 柱/面积/折线序列配置 */
  series: ComposedSeries[]
  /** 左侧 Y 轴刻度格式化 */
  leftYTickFormatter?: (value: unknown) => string
  /** 右侧 Y 轴刻度格式化 */
  rightYTickFormatter?: (value: unknown) => string
}

export function ComposedChartCard({
  title,
  subtitle,
  delta,
  deltaStatus = 'normal',
  highlights,
  data,
  xKey,
  series,
  leftYTickFormatter,
  rightYTickFormatter,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: ComposedChartCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="composed-chart-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-glaze-display text-[22px] font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-[14px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        {highlights && highlights.length > 0 ? (
          <div className="flex flex-wrap items-center gap-5">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col">
                <span className="text-[12px] font-medium" style={{ color: theme.soft }}>
                  {h.label}
                </span>
                <span
                  className="font-glaze-display text-[22px] leading-6 font-semibold tabular-nums"
                  style={{
                    color: h.hue
                      ? theme.dark
                        ? HUE_PALETTES[h.hue][300]
                        : HUE_PALETTES[h.hue][700]
                      : theme.ink,
                  }}
                >
                  {h.value}
                </span>
              </div>
            ))}
          </div>
        ) : delta ? (
          <StatusPill status={deltaStatus} showDot={false} size="sm">
            {delta}
          </StatusPill>
        ) : null}
      </div>

      <div className="min-h-68 flex-1 w-full">
        <ComposedChart
          data={data}
          xKey={xKey}
          series={series}
          leftYTickFormatter={leftYTickFormatter}
          rightYTickFormatter={rightYTickFormatter}
          tone={tone}
          className={size === 'f' ? 'h-[297px]' : 'h-[307px]'}
        />
      </div>
    </Tile>
  )
}
