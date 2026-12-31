import * as React from 'react'
import { CheckIcon, PackageIcon, TruckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface OrderTrackingStep {
  /** Checkpoint name */
  label: string
  /** Arrival or update time */
  time?: string
}

export interface OrderTrackingCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Order or tracking number */
  orderNo: string
  /** Carrier name */
  carrier: string
  /** Shipping status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Estimated delivery time */
  eta: string
  /** Current checkpoint index (0-based) */
  currentStep: number
  /** Shipping checkpoints */
  steps: OrderTrackingStep[]
  /** Card background */
  tone?: TileTone
}

export function OrderTrackingCard({
  orderNo,
  carrier,
  status = 'info',
  statusLabel = '运输中',
  eta,
  currentStep,
  steps,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: OrderTrackingCardProps) {
  const theme = TILE_THEMES[tone]
  const footerBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  const tall = size === 't'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="order-tracking-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <PackageIcon size={18} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
            <span className="truncate font-glaze-display text-base font-semibold text-(--tile-ink)">
              {carrier}
            </span>
          </div>
          <div className="mt-0.5 truncate font-glaze-mono text-xs text-(--tile-soft)">
            {orderNo}
          </div>
        </div>
        <StatusPill status={status} size="sm">
          {statusLabel}
        </StatusPill>
      </div>

      <div className={cn('flex', tall ? 'flex-1 flex-col' : 'items-start')}>
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep
          const isCurrent = idx === currentStep
          const isReached = idx <= currentStep

          return (
            <React.Fragment key={`${step.label}-${idx}`}>
              {idx > 0 && !tall && (
                <span
                  aria-hidden="true"
                  className="mx-1 mt-[11px] h-0.5 flex-1 rounded-full"
                  style={{
                    backgroundColor: isReached ? theme.accent : theme.track,
                  }}
                />
              )}
              <div
                className={cn(
                  'relative flex',
                  tall
                    ? 'flex-1 gap-x-3 last:flex-none'
                    : 'min-w-12 shrink-0 flex-col items-center gap-1 text-center',
                )}
              >
                {tall && idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-[11px] top-7 bottom-1 w-0.5 rounded-full"
                    style={{ backgroundColor: idx < currentStep ? theme.accent : theme.track }}
                  />
                )}
                <span
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: isCompleted
                      ? theme.accent
                      : isCurrent
                        ? alpha(theme.accent, 20)
                        : theme.track,
                  }}
                >
                  {isCompleted ? (
                    <CheckIcon size={12} weight="bold" className="text-glaze-on-accent" />
                  ) : isCurrent ? (
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  ) : (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: alpha(theme.soft, 45) }}
                    />
                  )}
                </span>
                <div className={cn('flex min-w-0 flex-col', tall ? 'gap-0.5' : 'items-center gap-1')}>
                  <span
                    className={cn('font-medium', tall ? 'pt-0.5 text-sm leading-5' : 'text-xs leading-tight whitespace-nowrap')}
                    style={{ color: isReached ? theme.ink : theme.soft }}
                  >
                    {step.label}
                  </span>
                  {step.time && (
                    <span className="text-2xs leading-none whitespace-nowrap tabular-nums text-(--tile-soft)">
                      <bdi>{step.time}</bdi>
                    </span>
                  )}
                </div>
              </div>
            </React.Fragment>
          )
        })}
      </div>

      <div
        className="flex items-center justify-between gap-2 rounded-control px-3 py-1.5 text-xs"
        style={{ backgroundColor: footerBg }}
      >
        <span className="inline-flex items-center gap-1.5 text-(--tile-soft)">
          <TruckIcon size={14} weight="bold" style={{ color: theme.accent }} />
          <span>预计送达</span>
        </span>
        <span className="font-semibold tabular-nums text-(--tile-ink)">{eta}</span>
      </div>
    </Tile>
  )
}
