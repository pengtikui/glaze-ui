import { ArrowUpRightIcon, CalendarBlankIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface SubscriptionPlanCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Current plan name */
  planName: string
  /** Subscription status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Plan price display (e.g. "¥299") */
  price: string
  /** Billing period (e.g. "/ month", "/ year") */
  cycle?: string
  /** Next renewal or expiry date, not shown in `s` */
  renewalDate: string
  /** Seats used */
  seatsUsed: number
  /** Seat limit */
  seatsTotal: number
  /** Upgrade or manage button text */
  upgradeLabel?: string
  /** Called when the upgrade or manage button is clicked */
  onUpgrade?: () => void
  /** Card background */
  tone?: TileTone
}

export function SubscriptionPlanCard({
  planName,
  status = 'normal',
  statusLabel = '生效中',
  price,
  cycle = '/ 月',
  renewalDate,
  seatsUsed,
  seatsTotal,
  upgradeLabel = '升级套餐',
  onUpgrade,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SubscriptionPlanCardProps) {
  const theme = TILE_THEMES[tone]
  const safeTotal = Math.max(1, seatsTotal)
  const ratio = seatsUsed / safeTotal
  const seatHue: Hue | undefined =
    ratio >= 0.9 ? 'coral' : ratio >= 0.75 ? 'peach' : undefined

  const panelBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  const small = size === 's'
  const priceLine = (
    <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
      <span className="font-glaze-display text-2xl leading-none font-semibold tabular-nums text-(--tile-ink)">
        {price}
      </span>
      <span className="text-xs font-medium text-(--tile-soft)">{cycle}</span>
    </div>
  )

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="subscription-plan-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={cn('flex min-w-0 items-center gap-2', small && 'flex-1 justify-between')}>
          <span className="truncate font-glaze-display text-base font-semibold text-(--tile-ink)">
            {planName}
          </span>
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        </div>
        {!small && priceLine}
      </div>

      <div
        className={cn('flex flex-col gap-2', !small && 'rounded-inner px-4 py-3')}
        style={small ? undefined : { backgroundColor: panelBg }}
      >
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-(--tile-soft)">席位用量</span>
          <span className="font-semibold tabular-nums text-(--tile-ink)">
            {seatsUsed} / {seatsTotal}
          </span>
        </div>
        <Progress
          value={Math.min(safeTotal, Math.max(0, seatsUsed))}
          max={safeTotal}
          hue={seatHue}
          size="sm"
          aria-label="席位用量"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        {small ? (
          priceLine
        ) : (
          <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-(--tile-soft)">
            <CalendarBlankIcon size={14} weight="bold" className="shrink-0" />
            <span className="truncate tabular-nums">下次续费 {renewalDate}</span>
          </span>
        )}
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'primary'}
          onClick={onUpgrade}
        >
          <span>{upgradeLabel}</span>
          <ArrowUpRightIcon size={14} weight="bold" />
        </Button>
      </div>
    </Tile>
  )
}
