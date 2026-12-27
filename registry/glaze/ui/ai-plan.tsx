import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { Progress as BaseProgress } from '@base-ui/react/progress'
import {
  CaretDownIcon,
  CheckCircleIcon,
  CircleIcon,
  CircleNotchIcon,
  ListChecksIcon,
  MinusCircleIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'

export type AiPlanStepStatus = 'pending' | 'running' | 'done' | 'skipped' | 'error'

export interface AiPlanProps extends React.ComponentProps<typeof BaseCollapsible.Root> {
  /** Completed steps; shown with total as a count and progress bar */
  completed?: number
  /** Total steps; the count and bar need both completed and total */
  total?: number
  /** Plan is still being generated; the title shows a shimmer */
  streaming?: boolean
  /** Color of the icon, step count and progress bar */
  hue?: Hue
}

export interface AiPlanStepItem {
  id: string
  title: string
  detail?: string
  status: AiPlanStepStatus
  duration?: string
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

interface AiPlanContextValue {
  completed?: number
  total?: number
  streaming: boolean
  hue: Hue
}

const AiPlanContext = React.createContext<AiPlanContextValue>({
  streaming: false,
  hue: 'accent',
})

export function AiPlan({
  completed,
  total,
  streaming = false,
  hue = 'accent',
  defaultOpen = true,
  className,
  ...props
}: AiPlanProps) {
  const value = React.useMemo(
    () => ({ completed, total, streaming, hue }),
    [completed, total, streaming, hue],
  )
  return (
    <AiPlanContext.Provider value={value}>
      <BaseCollapsible.Root
        data-slot="ai-plan"
        data-streaming={streaming ? '' : undefined}
        defaultOpen={defaultOpen}
        className={cn('w-full rounded-inner bg-glaze-n25 p-4', className)}
        {...props}
      />
    </AiPlanContext.Provider>
  )
}

/** Collapsible trigger row and progress bar; put AiPlanTitle and AiPlanDescription in children. */
export function AiPlanHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { completed, total, hue } = React.useContext(AiPlanContext)
  const palette = HUE_PALETTES[hue]
  const hasCount = completed !== undefined && total !== undefined
  const pct = hasCount && total > 0 ? Math.round((completed / total) * 100) : null

  return (
    <div data-slot="ai-plan-header" className={cn('flex flex-col gap-2.5', className)} {...props}>
      <BaseCollapsible.Trigger
        data-slot="ai-plan-trigger"
        className="group flex w-full cursor-pointer items-center justify-between gap-3 text-start glaze-focus"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-icon"
            style={{ backgroundColor: palette[100], color: palette[700] }}
          >
            <ListChecksIcon size={15} weight="bold" />
          </span>
          <div className="min-w-0">{children}</div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {hasCount && (
            <span
              className="rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium"
              style={{ backgroundColor: palette[100], color: palette[700] }}
            >
              {completed}/{total}
            </span>
          )}
          <CaretDownIcon
            size={14}
            weight="bold"
            className="text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
          />
        </div>
      </BaseCollapsible.Trigger>
      {pct !== null && (
        <BaseProgress.Root aria-label="计划进度" data-slot="ai-plan-progress" value={pct}>
          <BaseProgress.Track className="h-1.5 w-full overflow-hidden rounded-full bg-glaze-track">
            <BaseProgress.Indicator
              className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ backgroundColor: palette[500] }}
            />
          </BaseProgress.Track>
        </BaseProgress.Root>
      )}
    </div>
  )
}

export function AiPlanTitle({ className, ...props }: React.ComponentProps<'div'>) {
  const { streaming } = React.useContext(AiPlanContext)
  return (
    <div
      data-slot="ai-plan-title"
      className={cn(
        'truncate font-glaze-display text-sm font-semibold text-glaze-n900',
        streaming && 'animate-glaze-shimmer',
        className,
      )}
      {...props}
    />
  )
}

export function AiPlanDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-plan-description"
      className={cn('truncate text-xs text-glaze-n600', className)}
      {...props}
    />
  )
}

export function AiPlanContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="ai-plan-content"
      className={cn(PANEL_MOTION, 'mt-3 flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export interface AiPlanStepProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  /** Name of the step */
  title: React.ReactNode
  /** Secondary line under the title */
  detail?: React.ReactNode
  /** State of the step, which sets its icon and styling */
  status?: AiPlanStepStatus
  /** Time taken as display text, e.g. 12s */
  duration?: string
}

export function AiPlanStep({
  title,
  detail,
  status = 'pending',
  duration,
  className,
  ...props
}: AiPlanStepProps) {
  const icon =
    status === 'done' ? (
      <CheckCircleIcon size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.normal.dot }} />
    ) : status === 'running' ? (
      <CircleNotchIcon
        size={15}
        weight="bold"
        className="animate-spin"
        style={{ color: HUE_PALETTES.accent[500] }}
      />
    ) : status === 'error' ? (
      <WarningCircleIcon size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.error.dot }} />
    ) : status === 'skipped' ? (
      <MinusCircleIcon size={15} weight="fill" className="text-glaze-n300" />
    ) : (
      <CircleIcon size={14} weight="bold" className="text-glaze-n300" />
    )

  return (
    <div
      data-slot="ai-plan-step"
      data-status={status}
      className={cn(
        'flex items-start gap-2.5 rounded-item px-3 py-2 transition-colors',
        status === 'running' ? 'bg-glaze-n0' : 'bg-transparent',
        status === 'skipped' && 'opacity-55',
        className,
      )}
      {...props}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'text-sm font-semibold',
              status === 'done'
                ? 'text-glaze-n700 line-through decoration-glaze-n300'
                : 'text-glaze-n900',
              status === 'running' && 'text-glaze-accent-900',
            )}
          >
            {title}
          </span>
          {duration && (
            <span className="shrink-0 font-glaze-mono text-xs text-glaze-n600">{duration}</span>
          )}
        </div>
        {detail && <div className="mt-0.5 text-xs text-glaze-n600">{detail}</div>}
      </div>
    </div>
  )
}

export function AiPlanFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-plan-footer"
      className={cn('mt-3 flex flex-wrap items-center justify-end gap-2 pt-2', className)}
      {...props}
    />
  )
}
