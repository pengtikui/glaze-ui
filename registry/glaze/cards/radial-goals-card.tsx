import { RadialChart, type RadialChartItem } from '@/components/ui/radial-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface RadialGoalItem extends RadialChartItem {
  detail?: string
}

export interface RadialGoalsCardProps extends CardTileProps {
  /** Heading of the card */
  title: string
  /** Short note to the right of the heading, e.g. the period; omit to hide it */
  subtitle?: string
  /** Formatted figure in the middle of the chart */
  centerValue: string
  /** Caption under the center figure */
  centerLabel?: string
  /** Goals drawn as rings and listed below, value is a percentage */
  goals: RadialGoalItem[]
  /** Card background */
  tone?: TileTone
}

export function RadialGoalsCard({
  title,
  subtitle,
  centerValue,
  centerLabel = '总达成率',
  goals,
  tone = 'white',
  size = 't',
  className,
  ...props
}: RadialGoalsCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="radial-goals-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        {subtitle && (
          <span className="shrink-0 text-xs" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>
      <RadialChart
        data={goals}
        tone={tone}
        className="h-49"
        innerRadius="36%"
        outerRadius="94%"
        barSize={12}
        centerValue={centerValue}
        centerLabel={centerLabel}
      />
      <div className="flex flex-col gap-2.5">
        {goals.map((g, idx) => {
          const c = g.color ?? (g.hue ? HUE_PALETTES[g.hue][500] : theme.accent)
          return (
            <div
              key={g.name}
              className="flex items-center justify-between gap-2 pt-2 text-sm"
              style={{ borderTop: idx === 0 ? 'none' : `1px solid ${theme.divider}` }}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: c }} />
                <span className="truncate font-semibold">{g.name}</span>
              </div>
              <div className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
                {g.detail && (
                  <span className="text-xs" style={{ color: theme.soft }}>
                    {g.detail}
                  </span>
                )}
                <span className="font-glaze-display font-bold">{g.value}%</span>
              </div>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
