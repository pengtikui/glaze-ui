import { cn } from 'cn'
import { SegmentedProgress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface DistributionSegment {
  /** Segment name */
  name: string
  /** Share percentage (0–100) */
  percent: number
  /** Segment hue (recommended) */
  hue?: Hue
  /** Custom CSS variable color, kept for compatibility */
  color?: string
  /** Optional display value (e.g. `¥482K` / `48 GB`) */
  amount?: string
  /** Optional secondary text, not shown in `s` and `t` */
  detail?: string
}

export interface DistributionBarCardProps extends CardTileProps<'s' | 'w' | 't' | 'l' | 'f'> {
  /** Card title */
  title: string
  /** Summary text on the right (compact grid layout) */
  summary?: string
  /** Headline summary number (e.g. `¥1.28M` / `256`) */
  total?: string | number
  /** Summary unit */
  unit?: string
  /** Period-over-period or change pill */
  delta?: string
  /** Semantic status of the change pill */
  deltaStatus?: Status
  /** Share segments, the legend lists the first four in `s`, two when `total` is set */
  segments: DistributionSegment[]
  /** Detail layout: grid (columns side by side) / list (stacked rows, recommended at L/F size) */
  layout?: 'grid' | 'list'
  /** Footnote, not shown in `s` */
  footnote?: string
}

const DEFAULT_HUES: Hue[] = ['sky', 'mint', 'periwinkle', 'peach', 'lilac', 'lemon', 'aqua', 'rose']

export function DistributionBarCard({
  title,
  summary,
  total,
  unit,
  delta,
  deltaStatus = 'normal',
  segments,
  layout,
  footnote,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: DistributionBarCardProps) {
  const theme = TILE_THEMES[tone]
  const small = size === 's'
  // In `s` the legend keeps the first segments; the bar still shows all of them
  const legend = small ? segments.slice(0, total === undefined ? 4 : 2) : segments
  const resolvedLayout = small ? 'list' : (layout ?? (size === 'l' || size === 't' ? 'list' : 'grid'))

  const getColor = (seg: DistributionSegment, idx: number) =>
    seg.color ?? HUE_PALETTES[seg.hue ?? DEFAULT_HUES[idx % DEFAULT_HUES.length]][500]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="distribution-bar-card"
      className={cn(resolvedLayout === 'list' ? 'justify-between gap-4' : 'justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div
            className={cn(
              'truncate',
              total !== undefined ? 'text-sm font-medium' : 'text-base font-semibold',
            )}
            style={total !== undefined ? { color: theme.soft } : undefined}
          >
            {title}
          </div>
          {total !== undefined && (
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums">
                {total}
              </span>
              {unit && (
                <span className="text-sm font-semibold" style={{ color: theme.soft }}>
                  {unit}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {delta && (
            <StatusPill status={deltaStatus} showDot={false} size="sm">
              {delta}
            </StatusPill>
          )}
          {summary && !(small && delta) && (
            <span className="text-sm whitespace-nowrap" style={{ color: theme.soft }}>
              {summary}
            </span>
          )}
        </div>
      </div>

      <SegmentedProgress
        size="lg"
        className="gap-[3px]"
        segments={segments.map((s, idx) => ({
          label: s.name,
          value: s.percent,
          color: getColor(s, idx),
        }))}
      />

      {resolvedLayout === 'list' ? (
        <div className={cn('flex flex-col', small ? 'gap-1' : size === 't' ? 'flex-1 justify-evenly gap-2.5' : 'gap-2.5')}>
          {legend.map((seg, idx) => (
            <div key={seg.name} className={cn('flex items-center justify-between gap-2', small ? 'text-xs' : 'text-sm')}>
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: getColor(seg, idx) }}
                />
                <span className={cn('truncate', small ? 'font-medium' : 'font-semibold')}>{seg.name}</span>
                {seg.detail && size !== 's' && size !== 't' && (
                  <span className="truncate text-xs" style={{ color: theme.soft }}>
                    {seg.detail}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3 whitespace-nowrap tabular-nums">
                {seg.amount && !small && <span className="font-glaze-display font-semibold">{seg.amount}</span>}
                <span className="w-10 text-end font-glaze-mono text-xs" style={{ color: theme.soft }}>
                  {seg.percent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(segments.length, 1), 6)}, minmax(0, 1fr))` }}
        >
          {segments.map((seg, idx) => (
            <div key={seg.name} className="flex min-w-0 flex-col gap-1">
              <span className="flex items-center gap-1.5 text-sm" style={{ color: theme.soft }}>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: getColor(seg, idx) }}
                />
                <span className="truncate">{seg.name}</span>
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-glaze-display text-xl font-semibold tabular-nums">
                  {seg.amount ?? `${seg.percent}%`}
                </span>
                {seg.amount && (
                  <span className="text-xs tabular-nums" style={{ color: theme.soft }}>
                    {seg.percent}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {footnote && !small && (
        <div className="text-xs" style={{ color: theme.soft }}>
          {footnote}
        </div>
      )}
    </Tile>
  )
}
