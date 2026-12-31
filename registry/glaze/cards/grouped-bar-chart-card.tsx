import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface GroupedBarChartCardProps extends CardTileProps<'w' | 't' | 'l' | 'f'> {
  /** Card title */
  title: string
  /** Legend name of series A */
  legendA: string
  /** Legend name of series B */
  legendB: string
  /** Hue of series A */
  hueA?: Hue
  /** Hue of series B */
  hueB?: Hue
  /** Grouped data */
  groups: { label: string; a: number; b: number }[]
}

export function GroupedBarChartCard({
  title,
  legendA,
  legendB,
  hueA = 'periwinkle',
  hueB = 'aqua',
  groups,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: GroupedBarChartCardProps) {
  const theme = TILE_THEMES[tone]
  const colorA = HUE_PALETTES[hueA][500]
  const colorB = HUE_PALETTES[hueB][500]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="grouped-bar-chart-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-glaze-display text-xl font-semibold">{title}</span>
        <div className="flex items-center gap-4 text-xs" style={{ color: theme.soft }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colorA }} />
            {legendA}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colorB }} />
            {legendB}
          </span>
        </div>
      </div>
      <div className={cn('relative w-full flex-1', size === 'w' ? 'min-h-25' : 'mt-2 min-h-58')}>
        <BarChart
          data={groups}
          xKey="label"
          series={[
            { dataKey: 'a', label: legendA, color: colorA },
            { dataKey: 'b', label: legendB, color: colorB },
          ]}
          tone={tone}
          barSize={20}
          barGap={6}
          showYAxis
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
