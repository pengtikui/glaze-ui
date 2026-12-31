import { cn } from 'cn'
import { QrCode } from '@/components/ui/qr-code'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface EventTicketCardProps extends CardTileProps<'w' | 't'> {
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
  const wide = size === 'w'

  return (
    <Tile size={size} tone={tone} data-slot="event-ticket-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col justify-between gap-5', wide && '@sm:flex-row')}>
        <div className={cn('flex flex-col gap-4', wide && '@sm:flex-1 @sm:justify-between')}>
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

        <div aria-hidden className={cn('-mx-6 flex items-center', wide && '@sm:mx-0 @sm:-my-6 @sm:flex-col')}>
          <span className={cn('-ms-2 size-4 shrink-0 rounded-full bg-glaze-canvas', wide && '@sm:ms-0 @sm:-mt-2')} />
          <span className={cn('mx-1.5 flex-1 border-t-2 border-dashed border-(--tile-track)', wide && '@sm:mx-0 @sm:my-1.5 @sm:border-s-2 @sm:border-t-0')} />
          <span className={cn('-me-2 size-4 shrink-0 rounded-full bg-glaze-canvas', wide && '@sm:me-0 @sm:-mb-2')} />
        </div>

        <div className={cn('flex flex-col items-center gap-2.5', wide && '@sm:justify-center @sm:gap-1.5')}>
          <QrCode className={cn(wide && '@sm:size-32 @sm:p-2')} value={codeValue} aria-label={`${title} · ${ticketNo}`} />
          <span className="font-glaze-mono text-xs tracking-wide text-(--tile-soft)">{ticketNo}</span>
        </div>
      </div>
    </Tile>
  )
}
