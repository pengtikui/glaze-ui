import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface MultiMetricItem {
  /** 指标标签 */
  label: string
  /** 指标数值 */
  value: string | number
  /** 可选单位 */
  unit?: string
  /** 可选环比文本，如 +14.2% */
  delta?: string
  /** 可选环比语义状态 */
  deltaStatus?: Status
  /** 可选迷你柱状图序列 */
  bars?: number[]
  /** 可选微柱/强调色系 */
  hue?: Hue
}

export interface MultiMetricCardProps extends CardTileProps {
  /** 可选卡片顶部标题 */
  title?: string
  /** 并排指标列表（推荐 2–4 项） */
  items: MultiMetricItem[]
}

export function MultiMetricCard({
  title,
  items,
  size = 'w',
  tone = 'sky',
  className,
  ...props
}: MultiMetricCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="multi-metric-card"
      className={cn(title ? 'justify-between' : 'justify-center', className)}
      {...props}
    >
      {title && (
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {title}
        </span>
      )}

      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))` }}
      >
        {items.map((m, i) => {
          const deltaColor = m.deltaStatus
            ? theme.dark
              ? theme.ink
              : SEMANTIC_TOKENS[m.deltaStatus].ink
            : m.hue
              ? theme.dark
                ? HUE_PALETTES[m.hue][300]
                : HUE_PALETTES[m.hue][700]
              : theme.accent
          return (
            <div
              key={m.label}
              className="flex min-w-0 flex-col gap-1"
              style={{
                paddingLeft: i === 0 ? 0 : 18,
                paddingRight: i === items.length - 1 ? 0 : 18,
                borderLeft: i === 0 ? 'none' : `1px solid ${theme.divider}`,
              }}
            >
              <span className="truncate text-[12px] font-medium" style={{ color: theme.soft }}>
                {m.label}
              </span>
              <span className="flex items-baseline gap-0.5 whitespace-nowrap">
                <span className="font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] tabular-nums">
                  {m.value}
                </span>
                {m.unit && (
                  <span className="text-[15px] font-bold" style={{ color: theme.soft }}>
                    {m.unit}
                  </span>
                )}
              </span>
              {m.delta && (
                <span className="text-[12px] font-semibold tabular-nums" style={{ color: deltaColor }}>
                  {m.delta}
                </span>
              )}
              {m.bars && m.bars.length > 0 && (
                <div className="mt-1.5">
                  <SparkChart
                    data={m.bars}
                    variant="bar"
                    hue={m.hue}
                    color={m.hue ? undefined : theme.accent}
                    mutedColor={theme.mutedBar}
                    label={m.label}
                    tone={tone}
                    className="h-7.5"
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
