import { cn } from 'cn'
import { GaugeChart, RadialChart, type RadialChartItem } from '@/components/ui/radial-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface RingCardProps extends CardTileProps<'s' | 'w' | 't'> {
  /** Metric label */
  label: string
  /** Single-ring numerator (completed amount) */
  numerator?: number
  /** Single-ring denominator (target amount) */
  denominator?: number
  /** Single-ring percentage (0–100, used when numerator/denominator are not passed) */
  percent?: number
  /** Single-ring caption at the bottom */
  description?: string
  /** Multi-ring data (switches to multi-ring radial score mode when passed) */
  rings?: RadialChartItem[]
  /** Main score in the multi-ring center */
  score?: string | number
  /** Secondary label in the multi-ring center */
  scoreLabel?: string
  /** Extra label in the top-right corner for multi-ring mode (e.g. `3 dimensions`) */
  badge?: string
}

export function RingCard({
  label,
  numerator,
  denominator,
  percent,
  description,
  rings,
  score,
  scoreLabel = '综合',
  badge,
  size = 's',
  tone = 'rose',
  className,
  ...props
}: RingCardProps) {
  const theme = TILE_THEMES[tone]

  if (rings && rings.length > 0) {
    return (
      <Tile
        size={size}
        tone={tone}
        data-slot="ring-card"
        className={cn('justify-between gap-2', className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
            {label}
          </span>
          {badge && (
            <span className="shrink-0 text-xs font-medium" style={{ color: theme.soft }}>
              {badge}
            </span>
          )}
        </div>

        <div className={cn('flex flex-1 items-center justify-between gap-2', size === 'w' && 'gap-10', size === 't' && 'flex-col justify-around gap-4')}>
          <div className={cn('shrink-0', size === 't' ? 'w-48' : 'w-28')}>
            <RadialChart
              data={rings}
              tone={tone}
              className={size === 't' ? 'h-48' : 'h-28'}
              innerRadius="38%"
              outerRadius="96%"
              barSize={size === 't' ? 13 : 8}
              centerValue={score}
              centerLabel={scoreLabel}
            />
          </div>
          <div className={cn('flex min-w-0 flex-col gap-1.5', size === 't' ? 'w-full gap-2.5' : 'flex-1')}>
            {rings.slice(0, 3).map((r, i) => {
              const c = r.color ?? (r.hue ? HUE_PALETTES[r.hue][500] : theme.accent)
              return (
                <div key={r.name ?? i} className={cn('flex items-center justify-between gap-1.5', size === 's' ? 'text-xs' : 'text-sm')}>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: c }} />
                    <span className="truncate" style={{ color: theme.soft }}>
                      {r.name}
                    </span>
                  </span>
                  <span className="shrink-0 font-glaze-display font-bold tabular-nums">{r.value}%</span>
                </div>
              )
            })}
          </div>
        </div>
      </Tile>
    )
  }

  const pct =
    percent !== undefined
      ? Math.max(0, Math.min(100, Math.round(percent)))
      : numerator !== undefined && denominator && denominator > 0
        ? Math.max(0, Math.min(100, Math.round((numerator / denominator) * 100)))
        : 0

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ring-card"
      className={cn('justify-between gap-3', size === 't' ? 'flex-col-reverse' : 'flex-row items-center', className)}
      {...props}
    >
      <span className={cn('flex min-w-0 flex-col', size === 't' ? 'gap-2' : 'flex-1 justify-between self-stretch')}>
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          {numerator !== undefined && denominator !== undefined ? (
            <span className="font-glaze-display text-3xl leading-9 font-bold whitespace-nowrap tabular-nums">
              {numerator}
              <span className="text-base" style={{ opacity: 0.85 }}>
                /{denominator}
              </span>
            </span>
          ) : (
            <span className="font-glaze-display text-4xl leading-10 font-bold whitespace-nowrap tabular-nums">
              {pct}%
            </span>
          )}
          {description && (
            <span className="truncate text-sm" style={{ color: theme.soft }}>
              {description}
            </span>
          )}
        </span>
      </span>
      <GaugeChart
        value={pct}
        max={100}
        label={label}
        valueText={`${pct}%`}
        variant="ring"
        color={theme.accent}
        trackColor={theme.track}
        tone={tone}
        barSize={size === 't' ? 20 : size === 'w' ? 15 : 11}
        className={cn(size === 't' && 'my-auto size-52 self-center', size === 'w' && 'size-36')}
      />
    </Tile>
  )
}
