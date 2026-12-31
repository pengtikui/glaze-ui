import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { SegmentedProgress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface ReceivablesAgingCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Age bands from not due yet to longest overdue */
  bands: ReceivablesBand[]
  /** Index of the band whose customers are listed at first; the oldest band by default */
  defaultBand?: number
  /** Symbol placed before the amounts */
  currency?: string
  /** Called when a customer is reminded to pay */
  onRemind?: (customer: ReceivablesCustomer) => void
}

export interface ReceivablesBand {
  label: string
  customers: ReceivablesCustomer[]
}

export interface ReceivablesCustomer {
  name: string
  amount: number
  /** Days past the due date; leave out when it is not due yet */
  overdueDays?: number
}

const HUES = [HUE_PALETTES.mint, HUE_PALETTES.lemon, HUE_PALETTES.peach, HUE_PALETTES.coral]

/** The bar splits the total by age. Pick a band to see who owes the money. */
export function ReceivablesAgingCard({
  title = '应收款',
  bands,
  defaultBand = bands.length - 1,
  currency = '¥',
  onRemind,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: ReceivablesAgingCardProps) {
  const theme = TILE_THEMES[tone]
  const [active, setActive] = React.useState(defaultBand)
  const [reminded, setReminded] = React.useState<string[]>([])
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`
  const amounts = bands.map((band) => band.customers.reduce((sum, c) => sum + c.amount, 0))
  const total = amounts.reduce((sum, a) => sum + a, 0)
  const hueOf = (i: number) => HUES[Math.round((i / Math.max(1, bands.length - 1)) * (HUES.length - 1))]
  const customerList = (band: ReceivablesBand) => (
    <ul className={cn('m-0 flex list-none flex-col p-0', size !== 'l' && 'gap-2')}>
      {band.customers.map((customer) => {
        const done = reminded.includes(customer.name)
        return (
          <li key={customer.name} className="flex min-h-8 items-center gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate font-medium">{customer.name}</span>
            {customer.overdueDays !== undefined && <span className="shrink-0 text-(--tile-soft) @max-sm:hidden">逾期 {customer.overdueDays} 天</span>}
            <span className="shrink-0 text-end tabular-nums">{money(customer.amount)}</span>
            {customer.overdueDays !== undefined && (
              <Button
                size="sm"
                variant={theme.dark ? 'dark-surface' : 'secondary'}
                disabled={done}
                onClick={() => {
                  setReminded([...reminded, customer.name])
                  onRemind?.(customer)
                }}
              >
                {done ? '已催款' : '催款'}
              </Button>
            )}
          </li>
        )
      })}
    </ul>
  )

  return (
    <Tile size={size} tone={tone} data-slot="receivables-aging-card" className={cn('@container justify-start gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-base font-semibold">{title}</span>
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{money(total)}</span>
      </div>

      <SegmentedProgress
        size="lg"
        aria-label={title}
        segments={bands.map((band, i) => ({ value: amounts[i], label: band.label, color: size === 'l' || i === active ? hueOf(i)[500] : alpha(hueOf(i)[500], 45) }))}
      />

      {/* The large card has room for every band, so there is nothing to switch */}
      {size === 'l' ? (
        <div className="flex flex-1 flex-col justify-between gap-3">
          {bands.map((band, i) => (
            <section key={band.label} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs text-(--tile-soft)">
                <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ backgroundColor: hueOf(i)[500] }} />
                <span className="font-medium">{band.label}</span>
                <span className="tabular-nums">{Math.round((amounts[i] / total) * 100)}%</span>
              </div>
              {customerList(band)}
            </section>
          ))}
        </div>
      ) : (
        <Tabs value={active} onValueChange={(value) => setActive(value as number)}>
          <TabsList className="w-full @max-sm:rounded-inner">
            {bands.map((band, i) => (
              <TabsTrigger key={band.label} value={i} className="px-2.5">
                <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ backgroundColor: hueOf(i)[500] }} />
                {band.label}
                <span className="font-normal tabular-nums">{Math.round((amounts[i] / total) * 100)}%</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {bands.map((band, i) => (
            <TabsContent key={band.label} value={i}>
              {customerList(band)}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </Tile>
  )
}
