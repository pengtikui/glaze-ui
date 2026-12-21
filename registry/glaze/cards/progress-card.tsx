import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ProgressCardProps extends CardTileProps {
  /** Metric or quota name */
  label: string
  /** Progress percentage (0–100); computed automatically when used/total are passed */
  percent?: number
  /** Amount used (quota mode) */
  used?: number
  /** Total quota (quota mode) */
  total?: number
  /** Quota unit (e.g. `times`, `GB`) */
  unit?: string
  /** Caption at the bottom (e.g. progress note or reset date) */
  description?: string
}

export function ProgressCard({
  label,
  percent,
  used,
  total,
  unit,
  description,
  size = 's',
  tone = 'peach',
  className,
  ...props
}: ProgressCardProps) {
  const theme = TILE_THEMES[tone]
  const isQuotaMode = used !== undefined && total !== undefined
  const computedPct =
    percent !== undefined
      ? Math.max(0, Math.min(100, Math.round(percent)))
      : isQuotaMode && total > 0
        ? Math.max(0, Math.min(100, Math.round((used / total) * 100)))
        : 0

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="progress-card"
      className={cn('justify-between', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        {isQuotaMode && (
          <span className="shrink-0 text-[12px] font-semibold tabular-nums" style={{ color: theme.accent }}>
            {computedPct}%
          </span>
        )}
      </div>

      {isQuotaMode ? (
        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="font-glaze-display text-[32px] leading-none font-bold tabular-nums">
            {used.toLocaleString()}
          </span>
          <span className="text-[14px] font-medium whitespace-nowrap" style={{ color: theme.soft }}>
            / {total.toLocaleString()}
            {unit ? ` ${unit}` : ''}
          </span>
        </div>
      ) : (
        <div className="flex items-baseline gap-1">
          <span className="font-glaze-display text-[48px] leading-[50px] font-bold tracking-[-0.03em] tabular-nums">
            {computedPct}
          </span>
          <span className="text-[17px] font-bold">%</span>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <Progress value={computedPct} size="md" />
        {description && (
          <span className="truncate text-[13px]" style={{ color: theme.soft }}>
            {description}
          </span>
        )}
      </div>
    </Tile>
  )
}
