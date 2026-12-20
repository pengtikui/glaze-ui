import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export interface ContactListCardProps extends CardTileProps {
  title: string
  contacts: { name: string; role: string; initials: string; hue: Hue; status: Status }[]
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
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="contact-list-card" {...props}>
      <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
      <div className="flex flex-col gap-3.5">
        {contacts.map((c) => (
          <div key={c.name} className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar hue={c.hue} size="sm"><AvatarFallback>{c.initials}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <div className="truncate text-[14px] font-bold text-(--tile-ink)">{c.name}</div>
                <div className="truncate text-[12px] text-(--tile-soft)">{c.role}</div>
              </div>
            </div>
            <StatusDot status={c.status} mode={c.status === 'normal' ? 'ripple' : 'static'} />
          </div>
        ))}
      </div>
    </Tile>
  )
}
