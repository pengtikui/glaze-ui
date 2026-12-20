import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ProgressCardProps extends CardTileProps {
  /** 指标或配额名称 */
  label: string
  /** 进度百分比（0–100）；若传入 used/total 则自动计算 */
  percent?: number
  /** 已用量（配额模式） */
  used?: number
  /** 总配额（配额模式） */
  total?: number
  /** 配额单位（如 `次`、`GB`） */
  unit?: string
  /** 底部说明文字（如进度说明或重置日） */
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
