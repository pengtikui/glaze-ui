import { HeatmapChart } from '@/components/ui/heatmap-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { DATAVIZ_PALETTES, type TileTone } from '@/lib/tokens'

export interface HeatmapCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Intensity levels 0..4 for 7 days × 24 hours, row by row from Monday 00:00 */
  matrix: number[]
  /** Time labels under the grid, from left to right */
  axisLabels?: string[]
  /** Card background */
  tone?: TileTone
}

const DAY_NAMES = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

export function HeatmapCard({
  title,
  matrix,
  axisLabels = ['00 时', '06 时', '12 时', '18 时', '23 时'],
  tone = 'white',
  size = 'w',
  className,
  ...props
}: HeatmapCardProps) {
  const levels = DATAVIZ_PALETTES.heatmapLevels

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3 py-5.5', className)} data-slot="heatmap-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <span className="flex items-center gap-1 text-xs text-(--tile-soft)">
          <span>少</span>
          {levels.map((c, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: c }} />
          ))}
          <span>多</span>
        </span>
      </div>
      <HeatmapChart
        values={matrix}
        rows={7}
        columns={24}
        axisLabels={axisLabels}
        tone={tone}
        className="flex-1"
        cellTooltip={({ row, col, level }) =>
          `${DAY_NAMES[row]} ${String(col).padStart(2, '0')}:00 · 活跃度 ${level}/4`
        }
      />
    </Tile>
  )
}
