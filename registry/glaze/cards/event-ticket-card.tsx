import { cn } from 'cn'
import { QrCode } from '@/components/ui/qr-code'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface EventTicketCardProps extends CardTileProps {
  /** Event name */
  title: string
  /** Venue */
  venue: string
  /** Label and value pairs, such as date, time and seat */
  details: { label: string; value: string }[]
  /** Ticket number printed under the code */
  ticketNo: string
  /** Text or link in the QR code; the ticket number by default */
  codeValue?: string
}

export function EventTicketCard({
  title,
  venue,
  details,
  ticketNo,
  codeValue = ticketNo,
  size = 't',
  tone = 'accent',
  className,
  ...props
}: EventTicketCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="event-ticket-card" className={cn('gap-5', className)} {...props}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xl font-semibold tracking-tight">{title}</span>
          <span className="text-sm text-(--tile-soft)">{venue}</span>
        </div>
        <dl className="m-0 flex flex-wrap justify-between gap-3">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-col gap-0.5">
              <dt className="text-xs text-(--tile-soft)">{detail.label}</dt>
              <dd className="m-0 text-sm font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden className="-mx-6 flex items-center">
        <span className="-ml-2 size-4 shrink-0 rounded-full bg-glaze-canvas" />
        <span className="mx-1.5 flex-1 border-t-2 border-dashed border-(--tile-track)" />
        <span className="-mr-2 size-4 shrink-0 rounded-full bg-glaze-canvas" />
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <QrCode value={codeValue} aria-label={`${title} · ${ticketNo}`} />
        <span className="font-glaze-mono text-xs tracking-wide text-(--tile-soft)">{ticketNo}</span>
      </div>
    </Tile>
  )
}
