import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface HorizontalBarRankCardProps extends CardTileProps<'s' | 'w' | 'l' | 'f'> {
  /** Card title */
  title: string
  /** Subtitle on the right */
  subtitle?: string
  /** Ranking data */
  data: readonly object[]
  /** Category field key */
  categoryKey: string
  /** Value field key */
  valueKey: string
  /** Value display name */
  valueLabel?: string
  /** Value unit */
  unit?: string
  /** Bar hue */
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
  hue = 'accent',
  tone = 'white',
  size = 'w',
  className,
  ...props
}: HorizontalBarRankCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2 pb-4', className)} data-slot="horizontal-bar-rank-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        {subtitle && (
          <span className="shrink-0 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>
      <div className="relative min-h-33 w-full flex-1">
        <BarChart
          data={data}
          xKey={categoryKey}
          orientation="horizontal"
          series={[{ dataKey: valueKey, label: valueLabel, hue, unit }]}
          showGrid
          showXAxis={false}
          showYAxis
          barSize={size === 'l' ? 28 : 14}
          tone={tone}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
