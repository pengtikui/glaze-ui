import * as React from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, alpha, glass } from '@/lib/tokens'

export interface OnboardingChecklistCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Card title */
  title: string
  /** Optional subtitle (e.g. current stage or progress summary) */
  subtitle?: string
  /** Onboarding steps */
  steps: OnboardingStep[]
  /** Called when a step's done state is toggled */
  onToggle?: (id: string, completed: boolean) => void
  /** Called when a step's action button is clicked */
  onStepAction?: (id: string) => void
}

export interface OnboardingStep {
  /** Unique step ID */
  id: string
  /** Step title */
  title: string
  /** Short step description */
  description?: string
  /** Whether it is done */
  completed?: boolean
  /** Optional action button text (e.g. "Set up") */
  actionLabel?: string
}

export function OnboardingChecklistCard({
  title,
  subtitle,
  steps,
  onToggle,
  onStepAction,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: OnboardingChecklistCardProps) {
  const theme = TILE_THEMES[tone]
  const stepsSignature = steps.map((s) => `${s.id}:${Boolean(s.completed)}`).join('|')

  const [checkedMap, setCheckedMap] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(steps.map((s) => [s.id, Boolean(s.completed)])),
  )

  React.useEffect(() => {
    setCheckedMap(Object.fromEntries(steps.map((s) => [s.id, Boolean(s.completed)])))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepsSignature])

  const doneCount = steps.filter((s) => Boolean(checkedMap[s.id])).length
  const totalCount = steps.length
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  const rowBg = theme.dark
    ? alpha(theme.ink, 8)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.55)

  const doneRowBg = theme.dark
    ? alpha(theme.ink, 5)
    : theme.id === 'white'
      ? alpha('var(--glaze-n25)', 55)
      : glass(0.32)

  const handleToggle = (id: string, next: boolean) => {
    setCheckedMap((prev) => ({ ...prev, [id]: next }))
    onToggle?.(id, next)
  }

  const tall = size === 't'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="onboarding-checklist-card"
      className={cn('justify-start gap-3.5', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate font-glaze-display text-xl leading-7 font-semibold">
            {title}
          </div>
          {subtitle && (
            <div className="mt-0.5 truncate text-xs" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-baseline gap-1.5 tabular-nums">
          <span className="text-sm font-semibold">
            {doneCount}/{totalCount}
          </span>
          {!tall && (
            <span className="text-xs" style={{ color: theme.soft }}>
              {pct}%
            </span>
          )}
        </div>
      </div>

      <Progress aria-label={title} value={pct} max={100} size="sm" />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pe-0.5">
        {steps.map((step) => {
          const isDone = Boolean(checkedMap[step.id])
          return (
            <div
              key={step.id}
              className={cn(
                'flex shrink-0 items-center justify-between gap-3 rounded-inner py-2.5 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                tall ? 'flex-1 px-3' : 'px-3.5',
              )}
              style={{ backgroundColor: isDone ? doneRowBg : rowBg }}
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 select-none">
                <Checkbox
                  checked={isDone}
                  onCheckedChange={(v) => handleToggle(step.id, Boolean(v))}
                  className="mt-0.5"
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span
                    className={cn('truncate text-sm leading-5 font-semibold', isDone && 'line-through')}
                    style={isDone ? { color: theme.soft } : undefined}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className="truncate text-xs leading-4" style={{ color: theme.soft }}>
                      {step.description}
                    </span>
                  )}
                </span>
              </label>

              {step.actionLabel && (
                <Button
                  size={tall ? 'icon' : 'sm'}
                  aria-label={tall ? step.actionLabel : undefined}
                  variant={isDone ? 'ghost' : theme.dark ? 'dark-surface' : 'secondary'}
                  onClick={() => onStepAction?.(step.id)}
                  className={cn('shrink-0', tall && 'size-8')}
                >
                  {!tall && step.actionLabel}
                  <ArrowRightIcon className="rtl:-scale-x-100" size={13} weight="bold" />
                </Button>
              )}
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
