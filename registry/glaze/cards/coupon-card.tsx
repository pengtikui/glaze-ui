import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface CouponCardProps extends CardTileProps<'s' | 'w'> {
  /** Amount or discount, such as `¥50` or `20% off` */
  amount: string
  /** Condition under the amount */
  condition: string
  /** Coupon name */
  title: string
  /** What it can be used for */
  scope: string
  /** Last day of use */
  expires: string
  /** Whether it is already claimed */
  claimed?: boolean
  /** Called when the claim button is clicked */
  onClaim?: () => void
}

export function CouponCard({
  amount,
  condition,
  title,
  scope,
  expires,
  claimed: claimedProp,
  onClaim,
  size = 'w',
  tone = 'coral',
  className,
  ...props
}: CouponCardProps) {
  const theme = TILE_THEMES[tone]
  const [claimedState, setClaimed] = React.useState(false)
  const claimed = claimedProp ?? claimedState

  const small = size === 's'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="coupon-card"
      className={cn('items-stretch justify-start gap-0 p-0', small ? 'flex-col' : 'flex-row', className)}
      {...props}
    >
      <div
        className={cn(
          'flex gap-1',
          small ? 'items-baseline justify-between px-5 pt-5 pb-3' : 'w-2/5 flex-col items-center justify-center px-4 py-6 text-center',
        )}
      >
        <span className="text-4xl font-bold tracking-tight whitespace-nowrap">{amount}</span>
        <span className="text-sm text-(--tile-soft)">{condition}</span>
      </div>

      <div aria-hidden className={cn('flex items-center', small ? 'h-0' : 'w-0 flex-col')}>
        <span className={cn('size-4 shrink-0 rounded-full bg-glaze-canvas', small ? '-ms-2' : '-mt-2')} />
        <span
          className={cn(
            'flex-1 border-dashed border-(--tile-track)',
            small ? 'mx-1.5 border-t-2' : 'my-1.5 border-s-2',
          )}
        />
        <span className={cn('size-4 shrink-0 rounded-full bg-glaze-canvas', small ? '-me-2' : '-mb-2')} />
      </div>

      <div className={cn('flex min-w-0 flex-1 flex-col justify-between', small ? 'gap-2 px-5 pt-3 pb-5' : 'gap-4 p-6')}>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className={cn('truncate font-semibold', small ? 'text-base' : 'text-lg')}>{title}</span>
          <span className={cn('text-sm text-(--tile-soft)', small ? 'truncate' : 'line-clamp-2')}>{scope}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="truncate text-xs text-(--tile-soft)">{expires}</span>
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            disabled={claimed}
            onClick={() => {
              setClaimed(true)
              onClaim?.()
            }}
          >
            {claimed ? '已领取' : '领取'}
          </Button>
        </div>
      </div>
    </Tile>
  )
}
