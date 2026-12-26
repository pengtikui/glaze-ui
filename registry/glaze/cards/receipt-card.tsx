import { cn } from 'cn'
import { Barcode, BarcodeBars } from '@/components/ui/barcode'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface ReceiptCardProps extends CardTileProps {
  /** Store name at the top of the receipt */
  store: string
  /** Date and time of the purchase */
  time: string
  /** Receipt number, also the content of the barcode */
  number: string
  /** Purchased items; their sum plus the adjustments makes the total */
  items: ReceiptItem[]
  /** Extra rows above the total, such as a discount */
  adjustments?: { label: string; amount: number }[]
  /** How it was paid */
  payment?: string
  /** Currency symbol */
  currency?: string
}

export interface ReceiptItem {
  name: string
  quantity: number
  /** Price of one */
  price: number
}

const TOOTH = 12

/** A till receipt with torn edges on a colored card. */
export function ReceiptCard({
  store,
  time,
  number,
  items,
  adjustments = [],
  payment,
  currency = '¥',
  size = 't',
  tone = 'mint',
  className,
  ...props
}: ReceiptCardProps) {
  const total =
    items.reduce((sum, item) => sum + item.quantity * item.price, 0) + adjustments.reduce((sum, row) => sum + row.amount, 0)
  const edge = `conic-gradient(from 135deg at top, transparent, var(--glaze-ink) 1deg 89deg, transparent 90deg) 50% 0 / ${TOOTH}px 51% repeat-x, conic-gradient(from -45deg at bottom, transparent, var(--glaze-ink) 1deg 89deg, transparent 90deg) 50% 100% / ${TOOTH}px 51% repeat-x`

  return (
    <Tile size={size} tone={tone} data-slot="receipt-card" className={cn('justify-center px-7 py-5', className)} {...props}>
      <div
        className="light -rotate-1 bg-glaze-n0 px-5 py-6 font-glaze-mono text-xs text-glaze-n900 tabular-nums"
        style={{ mask: edge }}
      >
        <div className="flex flex-col items-center gap-0.5 pb-3 text-center">
          <span className="text-base font-semibold">{store}</span>
          <span className="text-glaze-n600"><bdi>{time}</bdi></span>
        </div>
        <ul className="m-0 flex list-none flex-col gap-1.5 border-y border-dashed border-glaze-n400 px-0 py-3">
          {items.map((item) => (
            <li key={item.name} className="flex justify-between gap-2">
              <span className="min-w-0">
                {item.name}
                {item.quantity > 1 && <span className="text-glaze-n600"> ×{item.quantity}</span>}
              </span>
              <span>{(item.quantity * item.price).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <dl className="m-0 flex flex-col gap-1.5 py-3">
          {adjustments.map((row) => (
            <div key={row.label} className="flex justify-between gap-2 text-glaze-n600">
              <dt>{row.label}</dt>
              <dd className="m-0"><bdi dir="ltr">{row.amount.toFixed(2)}</bdi></dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-sm font-medium">合计</dt>
            <dd className="m-0 text-xl font-semibold">
              {currency}
              {total.toFixed(2)}
            </dd>
          </div>
          {payment && (
            <div className="flex justify-between gap-2 text-glaze-n600">
              <dt>支付</dt>
              <dd className="m-0">{payment}</dd>
            </div>
          )}
        </dl>
        <Barcode value={number} className="w-full rounded-none p-0">
          <BarcodeBars className="h-9 w-full" />
        </Barcode>
        <span className="mt-1 block text-center text-2xs text-glaze-n600">{number}</span>
      </div>
    </Tile>
  )
}
