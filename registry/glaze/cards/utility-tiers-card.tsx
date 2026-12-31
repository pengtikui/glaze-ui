import type * as React from 'react'
import { cn } from 'cn'
import { AreaChart } from '@/components/ui/area-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface UtilityTiersCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** What is metered and for which period */
  title: string
  /** Icon in front of the title */
  icon?: React.ReactNode
  /** Amount used so far in the period */
  used: number
  /** Unit of the amounts */
  unit: string
  /** Price tiers from cheapest to most expensive */
  tiers: UtilityTier[]
  /** Symbol placed before the prices */
  currency?: string
}

export interface UtilityTier {
  /** Last unit charged at this price; leave out for the top tier */
  upTo?: number
  /** Price per unit */
  price: number
}

/** A staircase of prices: every step is as wide as its tier, filled up to the amount used. */
export function UtilityTiersCard({
  title,
  icon,
  used,
  unit,
  tiers,
  currency = '¥',
  size = 'w',
  tone = 'lemon',
  className,
  ...props
}: UtilityTiersCardProps) {
  const lastBound = Math.max(...tiers.map((t) => t.upTo ?? 0))
  const end = Math.max(lastBound * 1.25, used * 1.08)
  const topPrice = Math.max(...tiers.map((t) => t.price))
  const steps = tiers.map((tier, i) => {
    const from = i === 0 ? 0 : (tiers[i - 1].upTo ?? 0)
    const to = tier.upTo ?? end
    return { ...tier, from, to, inside: Math.min(Math.max(used - from, 0), to - from) }
  })
  const current = Math.max(0, steps.findLastIndex((s) => used > s.from))
  const cost = steps.reduce((sum, s) => sum + s.inside * s.price, 0)
  const next = steps[current].upTo
  // A point where each tier starts, one in its middle to hold the price, and one where the usage ends
  const priceAt = (amount: number) => steps.findLast((s) => amount >= s.from)?.price ?? steps[0].price
  const points = [...new Set([...steps.flatMap((s) => [s.from, (s.from + s.to) / 2]), used, end])].sort((a, b) => a - b)
  const format = (value: number) => value.toLocaleString('en-US')

  return (
    <Tile size={size} tone={tone} data-slot="utility-tiers-card" className={cn('gap-4', className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="flex min-w-0 flex-col">
          <span className="flex items-center gap-1.5 text-sm text-(--tile-soft)">
            {icon}
            <span className="truncate">{title}</span>
          </span>
          <span className="text-4xl font-bold tracking-tight tabular-nums">
            {format(used)}
            <span className="ms-1 text-base font-medium tracking-normal text-(--tile-soft)">{unit}</span>
          </span>
        </div>
        <div className="flex shrink-0 flex-col items-end text-sm">
          <span className="text-lg font-semibold tabular-nums">
            {currency}
            {format(Math.round(cost))}
          </span>
          <span className="text-(--tile-soft)">{next === undefined ? '已到最高档' : `还有 ${format(next - used)} ${unit}进入下一档`}</span>
        </div>
      </div>

      <div className="relative min-h-32 w-full flex-1">
        <AreaChart
          aria-label={title}
          data={points.map((amount) => ({
            amount,
            used: amount <= used ? priceAt(amount) : undefined,
            left: amount >= used ? priceAt(amount) : undefined,
            price: steps.some((s) => amount === (s.from + s.to) / 2) ? priceAt(amount) : undefined,
          }))}
          xKey="amount"
          series={[
            { dataKey: 'left', label: '未用', color: 'var(--tile-ink)', fillOpacity: 0.12, strokeWidth: 0 },
            { dataKey: 'used', label: '已用', color: 'var(--tile-accent)', fillOpacity: 0.9, strokeWidth: 0 },
            { dataKey: 'price', label: '单价', color: 'transparent', strokeWidth: 0, showLabels: true },
          ]}
          curve="stepAfter"
          gradient={false}
          showGrid={false}
          showTooltip={false}
          yDomain={[0, topPrice]}
          xAxisProps={{ type: 'number', domain: [0, end], ticks: [0, ...steps.slice(1).map((s) => s.from)], interval: 0, padding: { left: 0, right: 0 } }}
          xTickFormatter={(amount) => format(Number(amount))}
          valueFormatter={(price) => `${currency}${price}`}
          margin={{ top: 22 }}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
