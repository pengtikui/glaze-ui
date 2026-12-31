import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface SwipeTransferCardProps extends CardTileProps<'s' | 'w'> {
  /** Person or company that gets the money */
  recipient: string
  /** Letters shown on the avatar */
  initials: string
  /** Avatar color */
  hue?: Hue
  /** Bank and last digits of the account */
  account: string
  /** Amount with its currency, such as `¥1,280.00` */
  amount: string
  /** Text on the track */
  actionLabel?: string
  /** Text after it went through */
  confirmedLabel?: string
  /** Sends the money. Return a promise to stay pending until it settles; a rejection lets people try again */
  onConfirm?: () => void | Promise<unknown>
}

export function SwipeTransferCard({
  recipient,
  initials,
  hue = 'accent',
  account,
  amount,
  actionLabel = '滑动转账',
  confirmedLabel = '已转账',
  onConfirm,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: SwipeTransferCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="swipe-transfer-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-center gap-3">
        <Avatar hue={hue} size="md">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold">{recipient}</span>
          <span className="truncate text-sm text-(--tile-soft)">{account}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <span className="text-4xl font-bold tracking-tight">{amount}</span>
        <SwipeToConfirm onConfirm={onConfirm}>
          <SwipeToConfirmLabel>
            {(status) =>
              ({ idle: actionLabel, pending: '正在转账', confirmed: confirmedLabel, error: undefined })[status]
            }
          </SwipeToConfirmLabel>
          <SwipeToConfirmThumb />
        </SwipeToConfirm>
      </div>
    </Tile>
  )
}
