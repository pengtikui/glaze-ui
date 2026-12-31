import * as React from 'react'
import { CheckIcon, WarningIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface InvoiceMatchCardProps extends CardTileProps<'l' | 'f'> {
  /** Supplier who sent the invoice */
  supplier: string
  /** Invoice number */
  invoiceNo: string
  /** Lines of the invoice next to what was ordered and received */
  lines: InvoiceMatchLine[]
  /** Symbol placed before the amounts */
  currency?: string
  /** Called with the amount backed by order and receipt when the payment is approved */
  onApprove?: (payable: number) => void
  /** Called when the invoice is sent back to the supplier */
  onReturn?: () => void
}

export interface InvoiceMatchLine {
  name: string
  /** Quantity and unit price on the purchase order */
  ordered: { quantity: number; price: number }
  /** Quantity that arrived */
  received: number
  /** Quantity and unit price on the invoice */
  invoiced: { quantity: number; price: number }
}

/** The part of a line that order and receipt both back up */
const payableOf = ({ ordered, received, invoiced }: InvoiceMatchLine) =>
  Math.min(ordered.quantity, received, invoiced.quantity) * Math.min(ordered.price, invoiced.price)

function Cell({ off, quantity, price }: { off: boolean; quantity: string; price?: string }) {
  return (
    <TableCell className="p-0.5">
      <span className={cn('flex h-13 flex-col items-end justify-center rounded-item px-2 tabular-nums sm:px-3', off && 'bg-glaze-coral-100 text-glaze-coral-900')}>
        <span className={cn('flex items-center gap-1', off && 'font-semibold')}>
          {off && <WarningIcon size={14} weight="fill" aria-label="不一致" />}
          {quantity}
        </span>
        {price && <span className={cn('text-xs', off ? 'text-glaze-coral-700' : 'text-(--tile-soft)')}>{price}</span>}
      </span>
    </TableCell>
  )
}

/** Order, receipt and invoice side by side; cells that disagree with the order light up. */
export function InvoiceMatchCard({
  supplier,
  invoiceNo,
  lines,
  currency = '¥',
  onApprove,
  onReturn,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: InvoiceMatchCardProps) {
  const theme = TILE_THEMES[tone]
  const [decision, setDecision] = React.useState<'approved' | 'returned' | null>(null)
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`
  const billed = lines.reduce((sum, line) => sum + line.invoiced.quantity * line.invoiced.price, 0)
  const payable = lines.reduce((sum, line) => sum + payableOf(line), 0)

  return (
    <Tile size={size} tone={tone} data-slot="invoice-match-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{supplier}</span>
          <span className="truncate font-glaze-mono text-xs text-(--tile-soft)">{invoiceNo}</span>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="text-xs text-(--tile-soft)">多开</span>
          <span className={cn('text-xl font-semibold tracking-tight tabular-nums', billed > payable && 'text-glaze-coral-700')}>{money(billed - payable)}</span>
        </div>
      </div>

      <Table density="compact">
        <TableHeader>
          <TableRow>
            <TableHead scope="col" className="border-0 px-0">商品</TableHead>
            <TableHead scope="col" className="border-0 px-2.5 text-end sm:px-3.5">采购单</TableHead>
            <TableHead scope="col" className="border-0 px-2.5 text-end sm:px-3.5">收货单</TableHead>
            <TableHead scope="col" className="border-0 px-2.5 text-end sm:px-3.5">发票</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y-0">
          {lines.map((line) => {
            const { ordered, received, invoiced } = line
            const matches = received === ordered.quantity && invoiced.quantity === received && invoiced.price === ordered.price
            return (
              <TableRow key={line.name} className="hover:bg-transparent">
                <TableHead scope="row" className="max-w-24 border-0 px-0 pe-2 whitespace-normal text-(--tile-ink)">
                  <span className="flex items-center gap-1.5">
                    <span className="line-clamp-2">{line.name}</span>
                    {matches && <CheckIcon size={14} weight="bold" aria-label="一致" className="shrink-0 text-glaze-mint-700" />}
                  </span>
                </TableHead>
                <Cell off={false} quantity={String(ordered.quantity)} price={money(ordered.price)} />
                <Cell off={received !== ordered.quantity} quantity={String(received)} />
                <Cell
                  off={invoiced.quantity !== received || invoiced.price !== ordered.price}
                  quantity={String(invoiced.quantity)}
                  price={money(invoiced.price)}
                />
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm">
          <span className="text-(--tile-soft)">应付</span> <span className="text-base font-semibold tabular-nums">{money(payable)}</span>
          <span className="text-(--tile-soft) tabular-nums"> / 发票 {money(billed)}</span>
        </span>
        {decision ? (
          <span className="flex h-8 items-center text-sm text-(--tile-soft)">{decision === 'approved' ? '已提交付款' : '已退回供应商'}</span>
        ) : (
          <span className="flex gap-2">
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'secondary'}
              onClick={() => {
                setDecision('returned')
                onReturn?.()
              }}
            >
              退回
            </Button>
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'primary'}
              onClick={() => {
                setDecision('approved')
                onApprove?.(payable)
              }}
            >
              按应付付款
            </Button>
          </span>
        )}
      </div>
    </Tile>
  )
}
