import * as React from 'react'
import { CopyIcon, DownloadSimpleIcon, PrinterIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'

export type FinanceInvoiceBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface FinanceInvoiceBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Invoice shown; pass it together with onInvoiceChange to control it */
  invoice?: Invoice
  /** Invoice the block starts with when it manages it itself */
  defaultInvoice?: Invoice
  /** Called with the next invoice when payment is recorded */
  onInvoiceChange?: (invoice: Invoice, eventDetails: FinanceInvoiceBlockChangeEventDetails) => void
  /** Currency symbol before every amount */
  currency?: string
  /** Called when the reminder button is clicked */
  onRemind?: () => void
  /** Called when payment is recorded */
  onMarkPaid?: () => void
  /** Called when the PDF is requested; without it the button is hidden */
  onDownload?: () => void
  /** Called when the print button is clicked; without it the browser print dialog opens */
  onPrint?: () => void
}

export interface Invoice {
  /** Invoice number */
  number: string
  /** Formatted issue date */
  issuedAt: string
  /** Formatted due date */
  dueAt: string
  /** Whether payment is recorded */
  paid?: boolean
  /** Text on the status pill while unpaid */
  dueLabel?: string
  /** Seller */
  from: InvoiceParty
  /** Buyer */
  to: InvoiceParty
  /** Billed items */
  lines: InvoiceLine[]
  /** Tax rate, 0–1 */
  taxRate: number
  /** Payment account */
  payment: { label: string; value: string }[]
}

export interface InvoiceParty {
  /** Company or person name */
  name: string
  /** Address, tax number and similar lines */
  details: string[]
}

export interface InvoiceLine {
  /** Unique ID of the line */
  id: string
  /** What is billed */
  name: string
  /** Number of units */
  quantity: number
  /** Unit after the quantity */
  unit: string
  /** Price per unit before tax */
  price: number
}

const DEFAULT_INVOICE: Invoice = {
  number: 'INV-2026-0418',
  issuedAt: '2026-10-08',
  dueAt: '2026-11-07',
  dueLabel: '22 天后到期',
  from: { name: '白桦设计工作室', details: ['杭州市西湖区文三路 478 号', '税号 91330106MA2K8F3X7P'] },
  to: { name: '澄海物流有限公司', details: ['宁波市北仑区港城路 66 号', '税号 91330206MA7D5N2Q4R'] },
  lines: [
    { id: 'l1', name: '仓储系统界面设计', quantity: 18, unit: '天', price: 2400 },
    { id: 'l2', name: '图标与插画', quantity: 24, unit: '张', price: 350 },
    { id: 'l3', name: '上线支持', quantity: 5, unit: '天', price: 1800 },
  ],
  taxRate: 0.06,
  payment: [
    { label: '户名', value: '白桦设计工作室' },
    { label: '开户行', value: '杭州银行文三支行' },
    { label: '账号', value: '3301 0400 1782 6500' },
  ],
}

const formatMoney = (value: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function FinanceInvoiceBlock({
  invoice: invoiceProp,
  defaultInvoice = DEFAULT_INVOICE,
  onInvoiceChange,
  currency = '¥',
  onRemind,
  onMarkPaid,
  onDownload,
  onPrint,
  className,
  ...props
}: FinanceInvoiceBlockProps) {
  const [invoice, setInvoice] = useControllableState<Invoice, FinanceInvoiceBlockChangeEventDetails>(
    invoiceProp,
    defaultInvoice,
    onInvoiceChange,
  )
  const paid = invoice.paid ?? false
  const [reminded, setReminded] = React.useState(false)
  const subtotal = invoice.lines.reduce((sum, line) => sum + line.quantity * line.price, 0)
  const tax = subtotal * invoice.taxRate
  const status: Status = paid ? 'normal' : 'warning'

  return (
    <section
      data-slot="finance-invoice-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-8 p-6 sm:p-8 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="m-0 font-glaze-display text-2xl font-semibold">发票</h3>
            <span className="font-glaze-mono text-sm text-glaze-n600">{invoice.number}</span>
          </div>
          <div className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-sm tabular-nums">
            <span className="text-glaze-n600">开具</span>
            <span>{invoice.issuedAt}</span>
            <span className="text-glaze-n600">到期</span>
            <span>{invoice.dueAt}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            { label: '销售方', party: invoice.from },
            { label: '购买方', party: invoice.to },
          ].map(({ label, party }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1 text-sm">
              <span className="text-glaze-n600">{label}</span>
              <span className="text-base font-semibold">{party.name}</span>
              {party.details.map((line) => (
                <span key={line} className="break-words text-glaze-n700">
                  {line}
                </span>
              ))}
            </div>
          ))}
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>项目</TableHead>
              <TableHead className="text-right">数量</TableHead>
              <TableHead className="text-right">单价</TableHead>
              <TableHead className="text-right">金额</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoice.lines.map((line) => (
              <TableRow key={line.id}>
                <TableCell className="font-medium">{line.name}</TableCell>
                <TableCell className="text-right whitespace-nowrap tabular-nums">
                  {line.quantity} {line.unit}
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(line.price)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(line.quantity * line.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="ml-auto flex w-full max-w-72 flex-col gap-2 text-sm tabular-nums">
          <div className="flex justify-between">
            <span className="text-glaze-n600">小计</span>
            <span>{formatMoney(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-glaze-n600">税额 {Math.round(invoice.taxRate * 100)}%</span>
            <span>{formatMoney(tax)}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between border-t border-glaze-n100 pt-3">
            <span className="font-semibold">合计</span>
            <span className="text-xl font-semibold tracking-tight">
              {currency}
              {formatMoney(subtotal + tax)}
            </span>
          </div>
        </div>
      </Tile>

      <Tile className="min-w-0 gap-5 p-6">
        <StatusPill status={status} className="self-start">
          {paid ? '已收款' : invoice.dueLabel}
        </StatusPill>
        <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">
          {currency}
          {formatMoney(subtotal + tax)}
        </span>
        <KeyValueList>
          {invoice.payment.map((item) => (
            <KeyValueItem key={item.label}>
              <KeyValueLabel>{item.label}</KeyValueLabel>
              <KeyValueValue copyValue={item.value}>{item.value}</KeyValueValue>
            </KeyValueItem>
          ))}
        </KeyValueList>
        <div className="flex flex-col gap-2.5">
          {!paid && (
            <>
              <Button
                onClick={(event) => {
                  if (!setInvoice({ ...invoice, paid: true }, createChangeEventDetails('item-press', event))) return
                  onMarkPaid?.()
                }}
              >
                确认收款
              </Button>
              <Button
                variant="secondary"
                disabled={reminded}
                onClick={() => {
                  setReminded(true)
                  onRemind?.()
                }}
              >
                {reminded ? '已提醒' : '提醒付款'}
              </Button>
            </>
          )}
          <div className="flex gap-2.5">
            {onDownload ? (
              <Button variant="secondary" className="flex-1" onClick={onDownload}>
                <DownloadSimpleIcon size={16} />
                PDF
              </Button>
            ) : (
              <CopyButton value={invoice.number} size="md" variant="secondary" className="flex-1">
                <CopyIcon size={14} weight="bold" />
                复制编号
              </CopyButton>
            )}
            <Button variant="secondary" className="flex-1" onClick={() => (onPrint ? onPrint() : window.print())}>
              <PrinterIcon size={16} />
              打印
            </Button>
          </div>
        </div>
      </Tile>
    </section>
  )
}
