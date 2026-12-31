import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TILE_THEMES } from '@/lib/tokens'

export interface ReturnRequestCardProps extends CardTileProps<'t' | 'l'> {
  /** Order the items belong to */
  orderNo: string
  /** Items that can still be sent back */
  items: ReturnableItem[]
  /** Reasons to choose from */
  reasons: string[]
  /** Ids of the items picked at first */
  defaultPicked?: string[]
  /** Return shipping taken off the refund */
  shipping?: number
  /** Symbol placed before the amounts */
  currency?: string
  /** Called with the request when it is submitted */
  onSubmit?: (request: ReturnRequest) => void
}

export interface ReturnableItem {
  id: string
  name: string
  variant?: string
  /** Price paid per piece */
  price: number
  /** Pieces that can be returned */
  quantity: number
  /** Picture of the item */
  picture?: React.ReactNode
}

export interface ReturnRequest {
  items: { id: string; quantity: number }[]
  reason: string
  refund: number
}

export function ReturnRequestCard({
  orderNo,
  items,
  reasons,
  defaultPicked = [],
  shipping = 0,
  currency = '¥',
  onSubmit,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: ReturnRequestCardProps) {
  const theme = TILE_THEMES[tone]
  const [picked, setPicked] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(items.filter((item) => defaultPicked.includes(item.id)).map((item) => [item.id, item.quantity])),
  )
  const [reason, setReason] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`
  const goods = items.reduce((sum, item) => sum + (picked[item.id] ?? 0) * item.price, 0)
  const refund = Math.max(0, goods - (goods > 0 ? shipping : 0))

  const pick = (id: string, quantity: number) => {
    const { [id]: _, ...rest } = picked
    setPicked(quantity > 0 ? { ...rest, [id]: quantity } : rest)
  }

  return (
    <Tile size={size} tone={tone} data-slot="return-request-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-lg font-semibold">退货</span>
        <span className="truncate font-glaze-mono text-xs text-(--tile-soft)">{orderNo}</span>
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col gap-1 p-0">
        {items.map((item) => {
          const quantity = picked[item.id] ?? 0
          return (
            <li key={item.id} className="flex min-h-14 items-center gap-3">
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <Checkbox checked={quantity > 0} disabled={submitted} onCheckedChange={(on) => pick(item.id, on ? item.quantity : 0)}>
                  <CheckboxIndicator />
                </Checkbox>
                {item.picture}
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-medium">{item.name}</span>
                  <span className="truncate text-xs text-(--tile-soft)">{[item.variant, money(item.price)].filter(Boolean).join(' · ')}</span>
                </span>
              </label>
              {item.quantity > 1 && quantity > 0 ? (
                <NumberField value={quantity} min={1} max={item.quantity} disabled={submitted} onValueChange={(value) => pick(item.id, value ?? 1)}>
                  <NumberFieldGroup className="h-8 p-0.5" surface={theme.id === 'white' ? 'soft' : 'white'}>
                    <NumberFieldDecrement className="size-7" aria-label={`减少 ${item.name}`} />
                    <NumberFieldInput className="w-8 min-w-8 text-sm" aria-label={`${item.name} 退货数量`} />
                    <NumberFieldIncrement className="size-7" aria-label={`增加 ${item.name}`} />
                  </NumberFieldGroup>
                </NumberField>
              ) : (
                <span className="shrink-0 text-sm text-(--tile-soft)">× {item.quantity}</span>
              )}
            </li>
          )
        })}
      </ul>

      <ToggleGroup
        size="sm"
        aria-label="退货原因"
        disabled={submitted}
        value={reason ? [reason] : []}
        onValueChange={([next]) => setReason(next ?? null)}
        className="flex-wrap gap-2 bg-transparent p-0"
      >
        {reasons.map((option) => (
          <ToggleGroupItem key={option} value={option} className="glaze-hit-area [--glaze-hit-size:36px]">
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-(--tile-soft)">{shipping > 0 && goods > 0 ? `退款 · 已扣运费 ${money(shipping)}` : '退款'}</span>
          <span className="text-3xl font-bold tracking-tight tabular-nums" aria-live="polite">
            {money(refund)}
          </span>
        </div>
        <Button
          variant={theme.dark ? 'dark-surface' : 'primary'}
          disabled={submitted || goods === 0 || !reason}
          onClick={() => {
            if (!reason) return
            setSubmitted(true)
            onSubmit?.({ items: Object.entries(picked).map(([id, quantity]) => ({ id, quantity })), reason, refund })
          }}
        >
          {submitted ? '已申请' : '申请退货'}
        </Button>
      </div>
    </Tile>
  )
}
