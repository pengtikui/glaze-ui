import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export interface ContactListCardProps extends CardTileProps<'w' | 't'> {
  /** Heading of the list */
  title: string
  /** People listed top to bottom, each with an avatar and a status dot */
  contacts: { name: string; role: string; initials: string; hue: Hue; status: Status }[]
  /** Card background */
  tone?: TileTone
}

export function ContactListCard({
  title,
  contacts,
  tone = 'white',
  size = 't',
  className,
  ...props
}: ContactListCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-4', className)} data-slot="contact-list-card" {...props}>
      <span className="font-glaze-display text-base font-semibold">{title}</span>
      <div className={cn('grid grid-cols-1 gap-3.5', size === 'w' && 'flex-1 content-evenly @sm:grid-cols-2 @sm:gap-x-10')}>
        {contacts.map((c) => (
          <div key={c.name} className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar hue={c.hue} size="sm"><AvatarFallback>{c.initials}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-(--tile-ink)">{c.name}</div>
                <div className="truncate text-xs text-(--tile-soft)">{c.role}</div>
              </div>
            </div>
            <StatusDot status={c.status} mode={c.status === 'normal' ? 'ripple' : 'static'} />
          </div>
        ))}
      </div>
    </Tile>
  )
}
