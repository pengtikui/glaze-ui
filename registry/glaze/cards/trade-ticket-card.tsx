import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, glass, type TileTone } from '@/lib/tokens'

export type TradeSide = 'buy' | 'sell'
export type TradeOrderType = 'limit' | 'market'

export interface TradeOrder {
  side: TradeSide
  type: TradeOrderType
  /** Order price; market orders report the last price. */
  price: number
  quantity: number
  /** Estimated turnover (`price × quantity`), fee excluded. */
  amount: number
}

export interface TradeTicketCardProps extends CardTileProps<'t' | 'l'> {
  /** Ticker or security code */
  symbol: string
  /** Name of the security, also shown on the submit button */
  name: string
  /** Latest price; the initial limit price and the price of market orders */
  lastPrice: number
  /** Available cash, the limit for buy orders. */
  available: number
  /** Sellable shares, the limit for sell orders. */
  holding: number
  /** Shares per lot; steps and quick-fill amounts round down to it (default 100). */
  lotSize?: number
  /** Commission rate applied to the estimated amount (default 0.0003). */
  feeRate?: number
  /** Decimal places of the price field (default 2). */
  precision?: number
  /** Currency prefix of the summary figures (default `¥`). */
  currency?: string
  /** Side selected at first */
  defaultSide?: TradeSide
  /** Initial quantity (default 0, which keeps the submit button disabled). */
  defaultQuantity?: number
  /** Called with the order draft; the card performs no side effect itself. */
  onSubmit?: (order: TradeOrder) => void
  /** Card background */
  tone?: TileTone
}

const SIDE_OPTIONS: { value: TradeSide; label: string }[] = [
  { value: 'buy', label: '买入' },
  { value: 'sell', label: '卖出' },
]

const TYPE_OPTIONS = [
  { value: 'limit', label: '限价委托' },
  { value: 'market', label: '市价委托' },
]

const QUICK_FILLS = [
  { ratio: 0.25, label: '25%' },
  { ratio: 0.5, label: '50%' },
  { ratio: 0.75, label: '75%' },
  { ratio: 1, label: '全仓' },
]

// Tints the sliding thumb and the active label of the side switch. Buy takes the rising colour
// and sell the falling one (coral / mint, matching TREND_HUES); Tailwind needs the literal classes.
const SIDE_ACCENT: Record<TradeSide, string> = {
  buy: '[&>span[role=presentation]]:bg-glaze-coral-100! [&_[data-active]]:text-glaze-coral-700!',
  sell: '[&>span[role=presentation]]:bg-glaze-mint-100! [&_[data-active]]:text-glaze-mint-700!',
}

const SUBMIT_ACCENT: Record<TradeSide, { solid: string; onDark: string }> = {
  buy: {
    solid: 'bg-glaze-coral-700 hover:bg-glaze-coral-700',
    onDark: 'bg-glaze-coral-500 hover:bg-glaze-coral-500',
  },
  sell: {
    solid: 'bg-glaze-mint-700 hover:bg-glaze-mint-700',
    onDark: 'bg-glaze-mint-500 hover:bg-glaze-mint-500',
  },
}

export function TradeTicketCard({
  symbol,
  name,
  lastPrice,
  available,
  holding,
  lotSize = 100,
  feeRate = 0.0003,
  precision = 2,
  currency = '¥',
  defaultSide = 'buy',
  defaultQuantity = 0,
  onSubmit,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: TradeTicketCardProps) {
  const theme = TILE_THEMES[tone]
  const priceId = React.useId()
  const quantityId = React.useId()
  const [side, setSide] = React.useState<TradeSide>(defaultSide)
  const [type, setType] = React.useState<TradeOrderType>('limit')
  const [price, setPrice] = React.useState(lastPrice)
  const [quantity, setQuantity] = React.useState(defaultQuantity)

  const lot = Math.max(1, lotSize)
  const orderPrice = type === 'market' ? lastPrice : price
  const amount = Math.round(orderPrice * quantity * 100) / 100
  const fee = Math.round(amount * feeRate * 100) / 100
  const maxBuy =
    orderPrice > 0 ? Math.floor(available / (orderPrice * (1 + feeRate)) / lot) * lot : 0
  const limit = side === 'buy' ? maxBuy : holding
  const exceeds = side === 'buy' ? amount + fee > available : quantity > holding
  const canSubmit = quantity > 0 && orderPrice > 0 && !exceeds

  const fillQuantity = (ratio: number) =>
    side === 'sell' && ratio === 1 ? holding : Math.floor((limit * ratio) / lot) * lot

  const money = (n: number) =>
    `${currency}${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  const sideLabel = side === 'buy' ? '买入' : '卖出'
  const submitLabel = exceeds
    ? side === 'buy'
      ? '可用资金不足'
      : '可卖数量不足'
    : `${sideLabel} ${name}`

  const innerBg = theme.dark
    ? alpha(theme.ink, 8)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  const summary = [
    { label: '预估金额', value: money(amount) },
    { label: `手续费（${(feeRate * 100).toFixed(2)}%）`, value: money(fee) },
    side === 'buy'
      ? { label: '可用资金', value: money(available) }
      : { label: '可卖数量', value: `${holding.toLocaleString('en-US')} 股` },
  ]

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!canSubmit) return
    onSubmit?.({ side, type, price: orderPrice, quantity, amount })
  }

  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-3', className)} data-slot="trade-ticket-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate font-glaze-display text-xl leading-6 font-semibold">
            {name}
          </div>
          <div className="font-glaze-mono text-xs font-medium" style={{ color: theme.soft }}>
            {symbol}
          </div>
        </div>
        <div className="shrink-0 text-end">
          <div className="text-xs" style={{ color: theme.soft }}>
            最新价
          </div>
          <div className="font-glaze-display text-xl leading-7 font-semibold tracking-tight tabular-nums">
            {lastPrice.toFixed(precision)}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3">
        <div className="grid grid-cols-1 items-center gap-3 @sm:grid-cols-2">
          <SegmentedControl
            dark={theme.dark}
            aria-label="买卖方向"
            value={side}
            onValueChange={setSide}
            options={SIDE_OPTIONS}
            className={cn('grid h-11 w-full grid-cols-2', SIDE_ACCENT[side])}
          />
          <Select
            items={TYPE_OPTIONS}
            value={type}
            onValueChange={(v) => setType(v === 'market' ? 'market' : 'limit')}
          >
            <SelectTrigger aria-label="委托类型">
              <SelectValue placeholder="请选择" />
            </SelectTrigger>
            <SelectContent>
              {TYPE_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2">
          <div className="flex min-w-0 items-center gap-3 @sm:flex-col @sm:items-stretch @sm:gap-1.5">
            <label
              htmlFor={priceId}
              className="shrink-0 text-xs font-medium"
              style={{ color: theme.soft }}
            >
              委托价格
            </label>
            <NumberField
              id={priceId}
              value={orderPrice}
              onValueChange={(v) => setPrice(v ?? 0)}
              min={0}
              step={1 / 10 ** precision}
              format={{ minimumFractionDigits: precision, maximumFractionDigits: precision }}
              disabled={type === 'market'}
              className={cn('min-w-0 flex-1', type === 'market' && 'opacity-60')}
            >
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldUnit>元</NumberFieldUnit>
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </div>
          <div className="flex min-w-0 items-center gap-3 @sm:flex-col @sm:items-stretch @sm:gap-1.5">
            <label
              htmlFor={quantityId}
              className="shrink-0 text-xs font-medium"
              style={{ color: theme.soft }}
            >
              委托数量
            </label>
            <NumberField
              id={quantityId}
              value={quantity}
              onValueChange={(v) => setQuantity(Math.max(0, Math.floor(v ?? 0)))}
              min={0}
              step={lot}
              format={{ maximumFractionDigits: 0 }}
              className="min-w-0 flex-1"
            >
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldUnit>股</NumberFieldUnit>
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </div>
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="快捷仓位">
          {QUICK_FILLS.map((q) => {
            const target = fillQuantity(q.ratio)
            const isActive = target > 0 && quantity === target
            return (
              <Button
                key={q.label}
                type="button"
                size="sm"
                variant={
                  theme.dark
                    ? isActive
                      ? 'secondary'
                      : 'dark-surface'
                    : isActive
                      ? 'primary'
                      : 'secondary'
                }
                aria-pressed={isActive}
                disabled={target <= 0}
                onClick={() => setQuantity(target)}
                className="h-7 min-w-0 flex-1 px-0"
              >
                {q.label}
              </Button>
            )
          })}
        </div>

        <dl
          className="m-0 flex flex-col gap-1.5 rounded-inner px-4 py-2.5 @sm:grid @sm:grid-cols-3 @sm:gap-3"
          style={{ backgroundColor: innerBg }}
        >
          {summary.map((s) => (
            <div
              key={s.label}
              className="flex min-w-0 items-baseline justify-between gap-2 @sm:flex-col @sm:items-start @sm:gap-0"
            >
              <dt className="text-xs leading-4 whitespace-nowrap" style={{ color: theme.soft }}>
                {s.label}
              </dt>
              <dd className="m-0 max-w-full truncate font-glaze-display text-sm leading-5 font-semibold tabular-nums">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <Button
          type="submit"
          variant="primary"
          disabled={!canSubmit}
          className={cn(
            'mt-auto w-full text-glaze-on-inverse hover:brightness-110',
            theme.dark ? SUBMIT_ACCENT[side].onDark : SUBMIT_ACCENT[side].solid,
          )}
        >
          {submitLabel}
        </Button>
      </form>
    </Tile>
  )
}
