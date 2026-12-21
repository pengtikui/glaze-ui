import { cn } from 'cn'
import { GaugeChart, RadialChart, type RadialChartItem } from '@/components/ui/radial-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface RingCardProps extends CardTileProps {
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
          <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
            {label}
          </span>
          {badge && (
            <span className="shrink-0 text-[12px] font-semibold" style={{ color: theme.soft }}>
              {badge}
            </span>
          )}
        </div>

        <div className="flex flex-1 items-center justify-between gap-2">
          <div className="w-28 shrink-0">
            <RadialChart
              data={rings}
              tone={tone}
              className="h-28"
              innerRadius="38%"
              outerRadius="96%"
              barSize={8}
              centerValue={score}
              centerLabel={scoreLabel}
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            {rings.slice(0, 3).map((r, i) => {
              const c = r.color ?? (r.hue ? HUE_PALETTES[r.hue][500] : theme.accent)
              return (
                <div key={r.name ?? i} className="flex items-center justify-between gap-1.5 text-[12px]">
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
      className={cn('flex-row items-center justify-between gap-3', className)}
      {...props}
    >
      <span className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          {numerator !== undefined && denominator !== undefined ? (
            <span className="font-glaze-display text-[32px] leading-9 font-bold whitespace-nowrap tabular-nums">
              {numerator}
              <span className="text-[17px]" style={{ opacity: 0.55 }}>
                /{denominator}
              </span>
            </span>
          ) : (
            <span className="font-glaze-display text-[36px] leading-10 font-bold whitespace-nowrap tabular-nums">
              {pct}%
            </span>
          )}
          {description && (
            <span className="truncate text-[14px]" style={{ color: theme.soft }}>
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
        barSize={11}
      />
    </Tile>
  )
}
