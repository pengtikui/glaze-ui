import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface CartSummaryCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title?: string
  /** Products in the cart; setting a quantity to 0 removes the line */
  items: CartItem[]
  /** Currency sign shown before amounts */
  currency?: string
  /** Order value from which shipping is free */
  freeShippingFrom?: number
  /** Shipping cost below that value */
  shipping?: number
  /** Called with the new list when a quantity changes or a line is removed */
  onItemsChange?: (items: CartItem[]) => void
  /** Called with the cart lines when the checkout button is clicked */
  onCheckout?: (items: CartItem[]) => void
}

export interface CartItem {
  id: string
  name: string
  /** Size, color or other variant */
  variant?: string
  price: number
  quantity: number
}

export function CartSummaryCard({
  title = '购物车',
  items: initial,
  currency = '¥',
  freeShippingFrom,
  shipping = 0,
  onItemsChange,
  onCheckout,
  size = 't',
  tone = 'white',
  className,
  ...props
}: CartSummaryCardProps) {
  const theme = TILE_THEMES[tone]
  const [items, setItems] = React.useState(initial)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const missing = freeShippingFrom !== undefined ? freeShippingFrom - subtotal : 0
  const total = subtotal + (missing > 0 ? shipping : 0)
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`

  const setQuantity = (id: string, quantity: number) => {
    const next = items.flatMap((it) => (it.id !== id ? [it] : quantity > 0 ? [{ ...it, quantity }] : []))
    setItems(next)
    onItemsChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="cart-summary-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-xs text-(--tile-soft)">{items.reduce((n, it) => n + it.quantity, 0)} 件</span>
      </div>

      {items.length === 0 ? (
        <span className="flex-1 content-center text-center text-sm text-(--tile-soft)">还没有商品</span>
      ) : (
        <ul className="m-0 flex flex-1 list-none flex-col gap-4 p-0">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium">{item.name}</span>
                <span className="truncate text-xs text-(--tile-soft)">
                  {[item.variant, money(item.price)].filter(Boolean).join(' · ')}
                </span>
              </span>
              <NumberField value={item.quantity} min={0} max={99} onValueChange={(v) => setQuantity(item.id, v ?? 1)}>
                <NumberFieldGroup className="h-8 p-0.5" surface={theme.id === 'white' ? 'soft' : 'white'}>
                  <NumberFieldDecrement className="size-7" aria-label={`减少 ${item.name}`} />
                  <NumberFieldInput className="w-8 min-w-8 text-sm" aria-label={`${item.name} 数量`} />
                  <NumberFieldIncrement className="size-7" aria-label={`增加 ${item.name}`} />
                </NumberFieldGroup>
              </NumberField>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between text-(--tile-soft)">
          <span>运费</span>
          <span>{missing > 0 ? money(shipping) : '免运费'}</span>
        </div>
        {missing > 0 && items.length > 0 && (
          <span className="text-xs text-(--tile-soft)">再买 {money(missing)} 免运费</span>
        )}
        <div className="flex items-baseline justify-between">
          <span className="font-medium">合计</span>
          <span className="text-xl font-semibold tracking-tight">{money(items.length ? total : 0)}</span>
        </div>
      </div>

      <Button
        variant={theme.dark ? 'dark-surface' : 'primary'}
        disabled={items.length === 0}
        onClick={() => onCheckout?.(items)}
      >
        去结算
      </Button>
    </Tile>
  )
}
