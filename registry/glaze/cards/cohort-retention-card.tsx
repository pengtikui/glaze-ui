import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface CohortRetentionRow {
  /** Cohort name (e.g. "Week 1 of March") */
  cohort: string
  /** Initial cohort size */
  size: number
  /** Retention rate per period (0–100); pass null for periods not reached yet */
  values: (number | null)[]
}

export interface CohortRetentionCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title?: string
  /** Subtitle (sample range or metric definition) */
  subtitle?: string
  /** Period column headers (e.g. ["Week 0", "Week 1", ...]) */
  headers: string[]
  /** Cohort retention rows */
  rows: CohortRetentionRow[]
  /** Heatmap hue */
  hue?: Hue
  /** Card background */
  tone?: TileTone
}

const LEGEND_STEPS = [15, 38, 62, 88] as const

export function CohortRetentionCard({
  title = '留存同期群',
  subtitle,
  headers,
  rows,
  hue = 'accent',
  tone = 'white',
  size = 'f',
  className,
  ...props
}: CohortRetentionCardProps) {
  const theme = TILE_THEMES[tone]
  const accentColor = HUE_PALETTES[hue][500]
  const emptyBg = theme.dark
    ? alpha(theme.ink, 6)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.35)

  const large = size === 'l'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="cohort-retention-card"
      className={cn('min-w-0 justify-start gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-xl font-semibold text-(--tile-ink)">
            {title}
          </span>
          {subtitle && (
            <span className="text-xs text-(--tile-soft)">{subtitle}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-2xs text-(--tile-soft)">
          <span className="tabular-nums">低</span>
          <div className="flex items-center gap-1">
            {LEGEND_STEPS.map((pct) => (
              <span
                key={pct}
                aria-hidden="true"
                className="h-3 w-3 rounded-[4px]"
                style={{ backgroundColor: alpha(accentColor, pct) }}
              />
            ))}
          </div>
          <span className="tabular-nums">高</span>
        </div>
      </div>

      <div className={cn('overflow-x-auto', large && 'flex-1')}>
        <table className={cn('w-full border-separate text-start', large ? 'h-full border-spacing-1' : 'border-spacing-1.5')}>
          <thead>
            <tr>
              <th className="min-w-24 pb-1 pe-2 text-xs font-medium text-(--tile-soft) text-start">
                群组
              </th>
              <th className={cn('pb-1 pe-2 text-end text-xs font-medium text-(--tile-soft)', !large && 'min-w-16')}>
                人数
              </th>
              {headers.map((header) => (
                <th
                  key={header}
                  className={cn(
                    'pb-1 text-center text-xs font-medium whitespace-nowrap text-(--tile-soft)',
                    !large && 'min-w-16',
                  )}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.cohort}>
                <td className="pe-2 text-sm font-semibold whitespace-nowrap text-(--tile-ink)">
                  {row.cohort}
                </td>
                <td className="pe-2 text-end text-xs whitespace-nowrap tabular-nums text-(--tile-soft)">
                  {row.size.toLocaleString()}
                </td>
                {headers.map((header, idx) => {
                  const value = row.values[idx] ?? null
                  if (value === null) {
                    return (
                      <td
                        key={`${row.cohort}-${header}`}
                        className={cn('h-9 rounded-control text-center text-xs tabular-nums', large ? 'px-1' : 'px-2')}
                        style={{
                          backgroundColor: emptyBg,
                          color: alpha(theme.soft, 45),
                        }}
                      >
                        —
                      </td>
                    )
                  }

                  const clamped = Math.max(0, Math.min(100, value))
                  const opacity = Math.round(8 + (clamped / 100) * 44)
                  const formatted = Number.isInteger(clamped)
                    ? `${clamped}%`
                    : `${clamped.toFixed(1)}%`

                  return (
                    <td
                      key={`${row.cohort}-${header}`}
                      className={cn(
                        'h-9 rounded-control text-center text-xs font-medium whitespace-nowrap tabular-nums',
                        large ? 'px-1' : 'px-2',
                      )}
                      style={{
                        backgroundColor: alpha(accentColor, opacity),
                        color: theme.ink,
                      }}
                    >
                      {formatted}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
