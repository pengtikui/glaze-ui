import { BellIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CountBadge } from '@/components/ui/count-badge'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface NotificationDigestCardProps extends CardTileProps<'s' | 'w'> {
  /** Heading of the digest */
  title?: string
  /** Number of unread notifications, shown as a badge */
  unreadCount: number
  /** Tags with a count for each kind of notification */
  categories: { label: string; count: number; hue: Hue }[]
  /** Text of the most recent notification */
  latest: string
  /** Card background */
  tone?: TileTone
}

export function NotificationDigestCard({
  title = '消息摘要',
  unreadCount,
  categories,
  latest,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: NotificationDigestCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="notification-digest-card" {...props}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BellIcon size={18} weight="duotone" className="text-glaze-periwinkle-500" />
          <span className="font-glaze-display text-base font-semibold">{title}</span>
        </div>
        <CountBadge count={unreadCount} hue="coral" />
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <HueTag key={c.label} hue={c.hue} size="sm">
            {c.label} · {c.count}
          </HueTag>
        ))}
      </div>
      <p className="truncate rounded-item bg-glaze-n25 px-3 py-2 text-sm text-(--tile-soft)">
        最新：{latest}
      </p>
    </Tile>
  )
}
