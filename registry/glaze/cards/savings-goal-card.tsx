import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, alpha, glass, type Hue } from '@/lib/tokens'

export interface SavingsGoalCardProps extends CardTileProps {
  /** Savings goal name */
  title: string
  /** Amount saved */
  saved: number
  /** Target amount */
  target: number
  /** Currency symbol (default `¥`) */
  currency?: string
  /** Monthly deposit plan (e.g. `¥2,500 monthly`) */
  monthlyPlan?: string
  /** Estimated completion (e.g. `About 6 months to go`) */
  eta?: string
  /** Accent color of the progress bar and label */
  hue?: Hue
}

export function SavingsGoalCard({
  title,
  saved,
  target,
  currency = '¥',
  monthlyPlan,
  eta,
  hue,
  size = 's',
  tone = 'white',
  className,
  ...props
}: SavingsGoalCardProps) {
  const theme = TILE_THEMES[tone]
  const pct = target > 0 ? Math.min(100, Math.max(0, Math.round((saved / target) * 100))) : 0
  const palette = hue ? HUE_PALETTES[hue] : undefined

  const pillBg = theme.dark
    ? alpha(palette ? palette[500] : theme.ink, 20)
    : theme.id === 'white'
      ? (palette ? palette[100] : theme.track)
      : glass(0.68)

  const pillColor = theme.dark
    ? (palette ? palette[300] : theme.ink)
    : palette
      ? palette[700]
      : theme.accent

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="savings-goal-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {title}
        </span>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-bold tabular-nums"
          style={{ backgroundColor: pillBg, color: pillColor }}
        >
          {pct}%
        </span>
      </div>

      <div className="flex flex-col gap-0.5">
        <div className="flex min-w-0 items-baseline gap-0.5">
          <span className="shrink-0 text-[16px] font-bold" style={{ color: theme.soft }}>
            {currency}
          </span>
          <span className="truncate font-glaze-display text-[32px] leading-9 font-bold tracking-[-0.03em] tabular-nums">
            {saved.toLocaleString('zh-CN')}
          </span>
        </div>
        <span className="truncate font-glaze-mono text-[12px] tabular-nums" style={{ color: theme.soft }}>
          目标 {currency}
          {target.toLocaleString('zh-CN')}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <Progress value={pct} max={100} hue={hue} size="md" />
        {(monthlyPlan || eta) && (
          <div
            className="flex items-center justify-between gap-2 text-[12px]"
            style={{ color: theme.soft }}
          >
            {monthlyPlan && <span className="truncate">{monthlyPlan}</span>}
            {eta && <span className="shrink-0 whitespace-nowrap">{eta}</span>}
          </div>
        )}
      </div>
    </Tile>
  )
}
