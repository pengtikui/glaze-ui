import * as React from 'react'
import { ClockIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface SupportTicketCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Ticket number */
  ticketNo: string
  /** Subject line of the ticket */
  subject: string
  /** Customer who opened the ticket */
  customer: { name: string; initials: string; company?: string; hue?: Hue }
  /** Priority tag */
  priority?: { label: string; hue: Hue }
  /** Minutes left in the response time agreed with the customer */
  minutesLeft: number
  /** Full length of that response time in minutes */
  slaMinutes: number
  /** Person handling the ticket; shows an accept button without it */
  assignee?: string
  /** Called when the accept button is clicked */
  onAccept?: () => void
}

export function SupportTicketCard({
  ticketNo,
  subject,
  customer,
  priority,
  minutesLeft,
  slaMinutes,
  assignee,
  onAccept,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: SupportTicketCardProps) {
  const theme = TILE_THEMES[tone]
  const [accepted, setAccepted] = React.useState(false)
  const share = Math.min(1, Math.max(0, minutesLeft / slaMinutes))
  const urgent = share < 0.25

  return (
    <Tile size={size} tone={tone} data-slot="support-ticket-card" className={cn('gap-4', className)} {...props}>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <span className="font-glaze-mono text-xs text-(--tile-soft)">{ticketNo}</span>
          {priority && (
            <HueTag hue={priority.hue} size="xs">
              {priority.label}
            </HueTag>
          )}
        </div>
        <span className="line-clamp-2 text-base font-semibold">{subject}</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-xs text-(--tile-soft)">
          <ClockIcon size={14} aria-hidden />
          <span>{minutesLeft > 0 ? `${minutesLeft} 分钟内首次回复` : '已超时'}</span>
        </div>
        <span className="h-1.5 overflow-hidden rounded-full bg-(--tile-track)">
          <span
            className="block h-full rounded-full"
            style={{
              width: `${share * 100}%`,
              backgroundColor: urgent ? HUE_PALETTES.coral[500] : 'var(--tile-accent)',
            }}
          />
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Avatar hue={customer.hue} size="sm">
          <AvatarFallback>{customer.initials}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-medium">{customer.name}</span>
          {customer.company && <span className="truncate text-xs text-(--tile-soft)">{customer.company}</span>}
        </div>
        {assignee || accepted ? (
          <span className="shrink-0 text-sm text-(--tile-soft)">{assignee ?? '我'} 处理中</span>
        ) : (
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            onClick={() => {
              setAccepted(true)
              onAccept?.()
            }}
          >
            接单
          </Button>
        )}
      </div>
    </Tile>
  )
}
