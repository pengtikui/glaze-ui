import * as React from 'react'
import { cn } from 'cn'
import { ArrowClockwiseIcon, CheckIcon, ClockIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface WebhookAttempt {
  /** Interval or sequence label, e.g. "1m", "5m", "15m" */
  delay: string
  state: 'failed' | 'pending' | 'retrying' | 'succeeded'
  code?: string
}

export interface WebhookRetryCardProps extends CardTileProps {
  /** Heading of the card */
  title?: string
  /** Target callback URL */
  endpoint: string
  /** Last failure reason */
  errorMessage: string
  /** Delivery attempts, oldest first; read only on first render */
  attempts: WebhookAttempt[]
  /** Called when the retry button is pressed; the card then marks the last attempt succeeded */
  onRetry?: () => void
  /** Card background */
  tone?: TileTone
}

export function WebhookRetryCard({
  title = 'Webhook 重试',
  endpoint,
  errorMessage,
  attempts: initialAttempts,
  onRetry,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: WebhookRetryCardProps) {
  const theme = TILE_THEMES[tone]
  const [attempts, setAttempts] = React.useState(initialAttempts)
  const [retrying, setRetrying] = React.useState(false)

  const handleRetry = () => {
    onRetry?.()
    setRetrying(true)
    window.setTimeout(() => {
      setRetrying(false)
      setAttempts((prev) =>
        prev.map((a, idx) =>
          idx === prev.length - 1 ? { ...a, state: 'succeeded', code: '200' } : a,
        ),
      )
    }, 600)
  }

  const allSucceeded = attempts.some((a) => a.state === 'succeeded')

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="webhook-retry-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-glaze-display text-base font-semibold" style={{ color: theme.ink }}>
              {title}
            </span>
            <StatusPill status={allSucceeded ? 'normal' : 'error'} size="sm">
              {allSucceeded ? '已恢复' : '退避重试中'}
            </StatusPill>
          </div>
          <div className="mt-0.5 truncate font-glaze-mono text-xs" style={{ color: theme.soft }}>
            {endpoint}
          </div>
        </div>
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'secondary'}
          disabled={retrying}
          onClick={handleRetry}
        >
          <ArrowClockwiseIcon size={14} weight="bold" className={retrying ? 'animate-spin' : undefined} />
          <span>{retrying ? '发送中' : '重试'}</span>
        </Button>
      </div>

      <div className="flex items-start">
        {attempts.map((a, idx) => {
          const isFailed = a.state === 'failed'
          const isOk = a.state === 'succeeded'
          const isActive = a.state === 'retrying'
          const dotBg = isOk
            ? HUE_PALETTES.mint[500]
            : isFailed
              ? HUE_PALETTES.coral[500]
              : isActive
                ? HUE_PALETTES.peach[500]
                : theme.track

          return (
            <React.Fragment key={`${a.delay}-${idx}`}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-1 mt-[11px] h-0.5 flex-1 rounded-full"
                  style={{
                    backgroundColor: isFailed || isOk ? alpha(dotBg, 45) : theme.track,
                  }}
                />
              )}
              <div className="flex w-9 shrink-0 flex-col items-center gap-1.5">
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-glaze-on-accent"
                  style={{ backgroundColor: dotBg }}
                >
                  {isOk ? (
                    <CheckIcon size={12} weight="bold" />
                  ) : isFailed ? (
                    <XIcon size={12} weight="bold" />
                  ) : (
                    <ClockIcon size={12} weight="bold" style={{ color: isActive ? undefined : theme.soft }} />
                  )}
                </span>
                <span className="font-glaze-mono text-2xs leading-none whitespace-nowrap tabular-nums" style={{ color: theme.soft }}>
                  {a.delay}
                </span>
              </div>
            </React.Fragment>
          )
        })}
      </div>

      <div
        className="truncate rounded-control px-3 py-1.5 font-glaze-mono text-xs"
        style={{
          backgroundColor: theme.dark
            ? alpha(theme.ink, 10)
            : allSucceeded
              ? HUE_PALETTES.mint[50]
              : HUE_PALETTES.coral[50],
          color: allSucceeded ? HUE_PALETTES.mint[700] : HUE_PALETTES.coral[700],
        }}
      >
        {allSucceeded ? 'HTTP 200 OK · 回调已确认送达' : errorMessage}
      </div>
    </Tile>
  )
}
