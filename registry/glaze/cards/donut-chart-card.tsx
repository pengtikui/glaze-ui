import { PieChart } from '@/components/ui/pie-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface DonutSegment {
  name: string
  value: number
  color: string
  display?: string
}

export interface DonutChartCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Heading of the card */
  title: string
  /** Text opposite the heading; the number of segments is shown without it */
  subtitle?: string
  /** Caption in the center of the donut */
  totalLabel?: string
  /** Text in the center of the donut; the sum of the segments is shown without it */
  totalValue?: string
  /** Slices of the donut, also listed in the legend */
  segments: DonutSegment[]
  /** Card background */
  tone?: TileTone
}

export function DonutChartCard({
  title,
  subtitle,
  totalLabel = '合计',
  totalValue,
  segments,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: DonutChartCardProps) {
  const theme = TILE_THEMES[tone]
  const total = segments.reduce((s, x) => s + x.value, 0)
  const arcs = segments.map((seg) => {
    const frac = total > 0 ? seg.value / total : 0
    return {
      ...seg,
      pct: Math.round(frac * 100),
    }
  })

  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start', size === 'w' ? 'gap-3' : 'gap-5', className)} data-slot="donut-chart-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-sm" style={{ color: theme.soft }}>
          {subtitle ?? `${segments.length} 类`}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center gap-5 @sm:flex-row @sm:gap-9">
        <div className={cn('shrink-0', size === 'w' ? 'w-32' : 'w-36 @sm:w-45')}>
          <PieChart
            variant="donut"
            data={segments}
            tone={tone}
            className={size === 'w' ? 'h-32' : 'h-36 @sm:h-45'}
            innerRadius="64%"
            outerRadius="92%"
            paddingAngle={3}
            cornerRadius={6}
            centerValue={
              <span className={cn('block leading-tight', size === 'w' ? 'text-lg' : 'text-xl @sm:text-3xl')}>
                {totalValue ?? total.toLocaleString('en-US')}
              </span>
            }
            centerLabel={totalLabel}
            valueFormatter={(val, name) => {
              const found = arcs.find((a) => a.name === name)
              return found ? `${found.display ?? val} (${found.pct}%)` : val
            }}
          />
        </div>

        <div className="min-w-0 flex-1 w-full flex flex-col">
          {arcs.map((g, i) => (
            <div
              key={i}
              className={cn('flex items-center gap-2.5 text-sm', size === 'w' ? 'min-h-8' : 'min-h-9 @sm:min-h-11')}
              style={{ borderTop: i === 0 ? 'none' : `1px solid ${theme.divider}` }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: g.color }}
              />
              <span className="min-w-0 flex-1 truncate">{g.name}</span>
              <span className="shrink-0 font-semibold whitespace-nowrap">
                {g.display ?? g.value.toLocaleString('en-US')}
              </span>
              <span className="w-11 shrink-0 text-end whitespace-nowrap" style={{ color: theme.soft }}>
                {g.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Tile>
  )
}
