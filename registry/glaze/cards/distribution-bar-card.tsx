import { cn } from 'cn'
import { SegmentedProgress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  DATAVIZ_PALETTES,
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
  /** Optional secondary text */
  detail?: string
}

export interface DistributionBarCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Summary text on the right (compact grid layout) */
  summary?: string
  /** Headline summary number (e.g. `¥1.28M` / `256`) */
  total?: string | number
  /** Summary unit */
  unit?: string
  /** Period-over-period change */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Share segments */
  segments: DistributionSegment[]
  /** Detail layout: grid (columns side by side) / list (stacked rows, recommended at L/F size) */
  layout?: 'grid' | 'list'
  /** Footnote */
  footnote?: string
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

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
  const resolvedLayout = layout ?? (size === 'l' ? 'list' : 'grid')

  const getColor = (seg: DistributionSegment, idx: number) =>
    seg.color ??
    (seg.hue
      ? HUE_PALETTES[seg.hue][500]
      : DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length])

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
            <span
              className="text-sm font-medium whitespace-nowrap tabular-nums"
              style={{
                color: DELTA_HUES[deltaStatus]
                  ? HUE_PALETTES[DELTA_HUES[deltaStatus]][theme.dark ? 300 : 700]
                  : theme.soft,
              }}
            >
              {delta}
            </span>
          )}
          {summary && (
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
        <div className="flex flex-col gap-2.5">
          {segments.map((seg, idx) => (
            <div key={seg.name} className="flex items-center justify-between gap-2 text-sm">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: getColor(seg, idx) }}
                />
                <span className="truncate font-semibold">{seg.name}</span>
                {seg.detail && (
                  <span className="truncate text-xs" style={{ color: theme.soft }}>
                    {seg.detail}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3 whitespace-nowrap tabular-nums">
                {seg.amount && <span className="font-glaze-display font-semibold">{seg.amount}</span>}
                <span className="w-10 text-right font-glaze-mono text-xs" style={{ color: theme.soft }}>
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
                  <span className="font-glaze-mono text-xs tabular-nums" style={{ color: theme.soft }}>
                    {seg.percent}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {footnote && (
        <div className="text-xs" style={{ color: theme.soft }}>
          {footnote}
        </div>
      )}
    </Tile>
  )
}
