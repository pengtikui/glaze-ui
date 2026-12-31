import * as React from 'react'
import { cn } from 'cn'
import { ArrowsDownUpIcon, ArrowsLeftRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface CurrencyConverterCurrency {
  /** ISO code, rendered in mono (e.g. `USD`). */
  code: string
  name: string
  /** Value of 1 unit of this currency in the shared base currency (base itself = 1). */
  rateToBase: number
}

export interface CurrencyConverterState {
  from: string
  to: string
  amount: number
  /** Converted amount in the `to` currency; `NaN` when the input is not a number. */
  result: number
}

export interface CurrencyConverterCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Currencies offered in both selects, with their rates */
  currencies: CurrencyConverterCurrency[]
  /** Initial source currency code. */
  defaultFrom: string
  /** Initial target currency code. */
  defaultTo: string
  /** Amount entered at first */
  defaultAmount?: number
  /** Quote timestamp caption (e.g. `Updated 14:32`). */
  updatedAt?: string
  /** Fired whenever the amount or either currency changes. */
  onChange?: (state: CurrencyConverterState) => void
  /** Card background */
  tone?: TileTone
}

function formatAmount(value: number) {
  if (!Number.isFinite(value)) return '—'
  const small = value !== 0 && Math.abs(value) < 1
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: small ? 4 : 2,
  })
}

function formatRate(value: number) {
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString('en-US', { maximumFractionDigits: Math.abs(value) < 1 ? 6 : 4 })
}

export function CurrencyConverterCard({
  title = '汇率换算',
  currencies,
  defaultFrom,
  defaultTo,
  defaultAmount = 1,
  updatedAt,
  onChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: CurrencyConverterCardProps) {
  const theme = TILE_THEMES[tone]
  const [from, setFrom] = React.useState(defaultFrom)
  const [to, setTo] = React.useState(defaultTo)
  const [amountText, setAmountText] = React.useState(String(defaultAmount))

  const rateOf = (code: string) => currencies.find((c) => c.code === code)?.rateToBase
  const convert = (amount: number, fromCode: string, toCode: string) => {
    const fromRate = rateOf(fromCode)
    const toRate = rateOf(toCode)
    if (fromRate === undefined || !toRate) return Number.NaN
    return (amount * fromRate) / toRate
  }
  const parse = (text: string) => (text.trim() === '' ? Number.NaN : Number(text))

  const amount = parse(amountText)
  const result = convert(amount, from, to)
  const unitRate = convert(1, from, to)

  const update = (nextFrom: string, nextTo: string, nextText: string) => {
    setFrom(nextFrom)
    setTo(nextTo)
    setAmountText(nextText)
    const nextAmount = parse(nextText)
    onChange?.({
      from: nextFrom,
      to: nextTo,
      amount: nextAmount,
      result: convert(nextAmount, nextFrom, nextTo),
    })
  }

  const options = currencies.map((c) => ({ value: c.code, label: `${c.code} ${c.name}` }))
  const surface = theme.id === 'white' ? 'soft' : 'white'
  const pastel = !theme.dark && theme.id !== 'white'

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('gap-3', className)} data-slot="currency-converter-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {title}
        </span>
        {updatedAt && (
          <span className="shrink-0 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
            {updatedAt}
          </span>
        )}
      </div>

      <div className={cn('flex gap-2', tall ? 'flex-col' : 'flex-wrap items-center')}>
        <div className={cn('min-w-0', !tall && 'flex-1 basis-36')}>
          <InputGroup surface={surface}>
            <InputGroupInput
              aria-label="兑换金额"
              inputMode="decimal"
              value={amountText}
              onChange={(e) => {
                const [int = '', ...rest] = e.target.value.replace(/[^\d.]/g, '').split('.')
                update(from, to, rest.length > 0 ? `${int}.${rest.join('')}` : int)
              }}
              className="min-w-0 font-glaze-display font-bold tabular-nums"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText className="font-glaze-mono font-bold">{from}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
        <div className={cn('flex min-w-0 items-center gap-2', tall ? 'flex-col' : 'flex-[2] basis-64')}>
          <div className={cn('min-w-0', tall ? 'w-full' : 'flex-1')}>
            <Select
              items={options}
              value={from}
              onValueChange={(code) => code && update(code, code === to ? from : to, amountText)}
            >
              <SelectTrigger aria-label="源货币" surface={surface}>
                <SelectValue placeholder="请选择" />
              </SelectTrigger>
              <SelectContent>
                {options.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
            aria-label="交换币种"
            onClick={() => update(to, from, amountText)}
            className={pastel ? 'hover:brightness-95' : undefined}
            style={pastel ? { backgroundColor: glass(0.7), color: theme.ink } : undefined}
          >
            {tall ? <ArrowsDownUpIcon size={16} weight="bold" /> : <ArrowsLeftRightIcon size={16} weight="bold" />}
          </Button>
          <div className={cn('min-w-0', tall ? 'w-full' : 'flex-1')}>
            <Select
              items={options}
              value={to}
              onValueChange={(code) => code && update(code === from ? to : from, code, amountText)}
            >
              <SelectTrigger aria-label="目标货币" surface={surface}>
                <SelectValue placeholder="请选择" />
              </SelectTrigger>
              <SelectContent>
                {options.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-baseline gap-1.5">
          <span className="truncate font-glaze-display text-3xl leading-10 font-bold tracking-tight tabular-nums">
            {formatAmount(result)}
          </span>
          <span
            className="shrink-0 font-glaze-mono text-sm font-semibold"
            style={{ color: theme.soft }}
          >
            {to}
          </span>
        </div>
        <span
          className="shrink-0 text-xs whitespace-nowrap tabular-nums"
          style={{ color: theme.soft }}
        >
          1 {from} = {formatRate(unitRate)} {to}
        </span>
      </div>
    </Tile>
  )
}
