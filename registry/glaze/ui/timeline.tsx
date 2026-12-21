import * as React from 'react'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { useTileTheme } from '@/components/ui/tile'
import { SEMANTIC_TOKENS, type Status } from '@/lib/tokens'

export interface TimelineProps extends React.ComponentProps<'ol'> {}

export function Timeline({ className, ...props }: TimelineProps) {
  return (
    <ol
      data-slot="timeline"
      className={cn('m-0 flex w-full flex-col p-0 list-none', className)}
      {...props}
    />
  )
}

export interface TimelineItemProps extends React.ComponentProps<'li'> {
  /** Semantic status, passed to the default dot color */
  status?: Status
}

const TimelineItemContext = React.createContext<Status>('normal')

export function TimelineItem({
  status = 'normal',
  className,
  ...props
}: TimelineItemProps) {
  return (
    <TimelineItemContext.Provider value={status}>
      <li
        data-slot="timeline-item"
        data-status={status}
        className={cn('group/timeline relative flex gap-3 pb-4 last:pb-0', className)}
        {...props}
      />
    </TimelineItemContext.Provider>
  )
}

export function TimelineConnector({ className, style, ...props }: React.ComponentProps<'span'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <span
      data-slot="timeline-connector"
      aria-hidden="true"
      className={cn(
        'absolute top-3 bottom-0 left-[3.5px] w-0.5 group-last/timeline:hidden group-has-[>[data-slot=timeline-dot][data-icon]]/timeline:top-6 group-has-[>[data-slot=timeline-dot][data-icon]]/timeline:left-[11px]',
        !isTinted && 'bg-glaze-n150',
        className,
      )}
      style={isTinted ? { backgroundColor: theme.divider, ...style } : style}
      {...props}
    />
  )
}

export interface TimelineDotProps extends React.ComponentProps<'span'> {
  /** Overrides the semantic status of the parent TimelineItem */
  status?: Status
  /** Overrides the dot color (CSS color or variable) */
  color?: string
}

export function TimelineDot({
  status: statusProp,
  color,
  className,
  style,
  children,
  ...props
}: TimelineDotProps) {
  const ctxStatus = React.useContext(TimelineItemContext)
  const status = statusProp ?? ctxStatus
  const dotColor = color ?? SEMANTIC_TOKENS[status].dot

  if (children) {
    return (
      <span
        data-slot="timeline-dot"
        data-icon=""
        className={cn(
          'relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-glaze-n50 text-glaze-n700',
          className,
        )}
        style={style}
        {...props}
      >
        {children}
      </span>
    )
  }

  return (
    <StatusDot
      data-slot="timeline-dot"
      size="md"
      className={cn('relative z-10 mt-1 shrink-0', className)}
      style={{ color: dotColor, ...style }}
      {...props}
    />
  )
}

export function TimelineContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="timeline-content"
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      {...props}
    />
  )
}

export function TimelineTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="timeline-title"
      className={cn('truncate text-[14px] leading-5 font-semibold', className)}
      {...props}
    />
  )
}

export function TimelineDescription({ className, style, ...props }: React.ComponentProps<'p'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <p
      data-slot="timeline-description"
      className={cn('m-0 text-[13px] leading-relaxed', !isTinted && 'text-glaze-n600', className)}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

export function TimelineTime({ className, style, ...props }: React.ComponentProps<'time'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <time
      data-slot="timeline-time"
      className={cn('text-[12px] tabular-nums', !isTinted && 'text-glaze-n600', className)}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}
