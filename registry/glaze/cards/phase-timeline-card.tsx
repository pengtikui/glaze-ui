import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { TILE_THEMES, type TileTone, alpha } from '@/lib/tokens'

export interface PhaseItem {
  name: string
  date: string
  state: 'done' | 'cur' | 'todo'
}

export interface PhaseTimelineCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Heading of the timeline */
  title: string
  /** Short text at the right of the heading */
  subtitle?: string
  /** Stages in order; the one with state 'cur' is highlighted */
  phases: PhaseItem[]
  /** Card background */
  tone?: TileTone
}

export function PhaseTimelineCard({
  title,
  subtitle,
  phases,
  tone = 'mint',
  size = 'f',
  className,
  ...props
}: PhaseTimelineCardProps) {
  const theme = TILE_THEMES[tone]
  const curIdx = phases.findIndex((p) => p.state === 'cur')
  const doneCount = phases.filter((p) => p.state === 'done').length
  const progressSteps = curIdx >= 0 ? curIdx : Math.max(0, doneCount - 1)
  const totalGaps = Math.max(phases.length - 1, 1)
  const edgePct = 100 / (phases.length * 2)
  const fillPct = ((100 - edgePct * 2) * progressSteps) / totalGaps

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-7', className)} data-slot="phase-timeline-card" {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-glaze-display text-xl font-semibold">
          <bdi>{title}</bdi>
        </span>
        {subtitle && (
          <span className="text-sm" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <div
        className="@container relative grid"
        style={{ gridTemplateColumns: `repeat(${phases.length}, minmax(0, 1fr))` }}
      >
        {/* Background track */}
        <span
          aria-hidden="true"
          className="absolute top-2.25 h-1 rounded-full"
          style={{
            insetInlineStart: `${edgePct}%`,
            insetInlineEnd: `${edgePct}%`,
            backgroundColor: theme.track,
          }}
        />
        {/* Active progress track */}
        <span
          aria-hidden="true"
          className="absolute top-2.25 h-1 rounded-full transition-all duration-300"
          style={{
            insetInlineStart: `${edgePct}%`,
            width: `${fillPct}%`,
            backgroundColor: theme.accent,
          }}
        />
        {phases.map((p, i) => {
          const isCur = p.state === 'cur'
          const isTodo = p.state === 'todo'
          return (
            <span
              key={i}
              className="relative flex flex-col items-center gap-3 text-center"
            >
              <span
                className="w-5.5 h-5.5 rounded-full border-[3px]"
                style={{
                  backgroundColor: isTodo
                    ? theme.bg
                    : isCur
                      ? 'var(--glaze-n0)'
                      : theme.accent,
                  borderColor: isTodo ? alpha(theme.ink, 25) : theme.accent,
                  boxShadow: isCur ? `0 0 0 6px ${alpha(theme.accent, 25)}` : 'none',
                }}
              />
              <span className="flex flex-col gap-0.5 px-0.5 wrap-anywhere">
                <span
                  className="text-xs hyphens-auto @xs:text-sm"
                  style={{ fontWeight: isCur ? 700 : 500 }}
                >
                  {p.name}
                </span>
                <span className="text-xs" style={{ color: theme.soft }}>
                  {p.date}
                </span>
              </span>
            </span>
          )
        })}
      </div>
    </Tile>
  )
}
