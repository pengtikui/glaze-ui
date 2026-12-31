import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface ActivityFeedCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Activities in display order: who did what to which target, and when */
  feed: { user: string; initials: string; hue: Hue; action: string; target: string; time: string }[]
  /** Card background */
  tone?: TileTone
}

export function ActivityFeedCard({
  title,
  feed,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: ActivityFeedCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="activity-feed-card" {...props}>
      <span className="font-glaze-display text-xl font-semibold">{title}</span>
      <div className="flex flex-col gap-2.5">
        {feed.map((f, i) => (
          <div
            key={i}
            className="flex items-start gap-3 border-b border-glaze-n150 pb-2.5 last:border-b-0 last:pb-0"
          >
            <Avatar hue={f.hue} size="sm"><AvatarFallback>{f.initials}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <div className="text-sm leading-snug text-(--tile-ink)">
                <strong className="font-bold">{f.user}</strong>{' '}
                <span className="text-(--tile-soft)">{f.action}</span>{' '}
                <span className="font-semibold text-glaze-accent-700">{f.target}</span>
              </div>
              <div className="mt-0.5 text-xs text-(--tile-soft)">{f.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
