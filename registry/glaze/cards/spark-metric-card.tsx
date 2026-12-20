import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  alpha,
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface SparkMetricCardProps extends CardTileProps {
  /** 指标名称 */
  label: string
  /** 主数值 */
  value: string | number
  /** 数值单位 */
  unit?: string
  /** 趋势序列（用于面积、折线或迷你柱微图） */
  points: number[]
  /** 微图样式：area 面积图 / bar 迷你柱 / line 折线 */
  variant?: 'area' | 'bar' | 'line'
  /** 环比或变化标签，如 +12.4% */
  delta?: string
  /** 变化标签语义状态 */
  deltaStatus?: Status
  /** 微图强调色系（默认跟随卡片强调色） */
  hue?: Hue
}

export function SparkMetricCard({
  label,
  value,
  unit,
  points,
  variant = 'area',
  delta,
  deltaStatus = 'normal',
  hue,
  size = 's',
  tone = 'white',
  className,
  ...props
}: SparkMetricCardProps) {
  const theme = TILE_THEMES[tone]
  const pill = SEMANTIC_TOKENS[deltaStatus]
  const accent = hue
    ? theme.dark
      ? HUE_PALETTES[hue][300]
      : HUE_PALETTES[hue][500]
    : theme.accent

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="spark-metric-card"
      className={cn(className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        {delta && (
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap"
            style={{
              backgroundColor: theme.dark ? alpha(theme.ink, 14) : pill.pillBg,
              color: theme.dark ? theme.ink : pill.ink,
            }}
          >
            {delta}
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-[48px] leading-[50px] font-bold tracking-[-0.03em] tabular-nums">
          {value}
        </span>
        {unit && (
          <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
            {unit}
          </span>
        )}
      </div>

      <SparkChart
        data={points}
        variant={variant}
        color={accent}
        mutedColor={theme.mutedBar}
        label={label}
        unit={unit}
        tone={tone}
        className={variant === 'bar' ? 'h-8.5' : 'h-10'}
      />
    </Tile>
  )
}
