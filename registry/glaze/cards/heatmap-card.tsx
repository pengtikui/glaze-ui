import { HeatmapChart } from '@/components/ui/heatmap-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { DATAVIZ_PALETTES, type TileTone } from '@/lib/tokens'

export interface HeatmapCardProps extends CardTileProps {
  title: string
  /** 7 rows × 24 cols array of intensity levels 0..4 */
  matrix?: number[]
  axisLabels?: string[]
  tone?: TileTone
}

const DEFAULT_HEAT_MATRIX: number[] = (() => {
  const out: number[] = []
  for (let r = 0; r < 7; r++) {
    for (let h = 0; h < 24; h++) {
      const base =
        (h >= 9 && h <= 11) || (h >= 19 && h <= 22)
          ? 3
          : h >= 7 && h <= 23
            ? 1
            : 0
      const wk = r >= 5 ? (h >= 10 && h <= 22 ? 1 : -1) : 0
      const jitter = (r * 7 + h * 3) % 5 === 0 ? 1 : 0
      out.push(Math.max(0, Math.min(4, base + wk + jitter)))
    }
  }
  return out
})()

const DAY_NAMES = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

export function HeatmapCard({
  title,
  matrix = DEFAULT_HEAT_MATRIX,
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
        <span className="text-[17px] font-bold">{title}</span>
        <span className="flex items-center gap-1 text-[12px] text-(--tile-soft)">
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
