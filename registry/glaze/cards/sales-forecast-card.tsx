import * as React from 'react'
import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha } from '@/lib/tokens'

export interface SalesForecastCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Period the quota covers */
  period?: string
  /** Amount to reach in the period */
  quota: number
  /** Layers from certain to possible; each one is stacked on the ones before it */
  layers: SalesForecastLayer[]
  /** Index of the last layer counted in the forecast at first */
  defaultLayer?: number
  /** Symbol placed before the amounts */
  currency?: string
  /** Called with the index of the last counted layer when another one is picked */
  onLayerChange?: (index: number) => void
}

export interface SalesForecastLayer {
  label: string
  amount: number
  /** Number of deals in the layer, not shown in `t` */
  deals?: number
}

const SHADES = [100, 55, 25]

/** Pick a layer to count everything up to it; the headline says how far that is from the quota. */
export function SalesForecastCard({
  title,
  period,
  quota,
  layers,
  defaultLayer = 1,
  currency = '¥',
  onLayerChange,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: SalesForecastCardProps) {
  const [counted, setCounted] = React.useState(Math.min(defaultLayer, layers.length - 1))
  const money = (value: number) => `${currency}${Math.round(value).toLocaleString('en-US')}`
  const sum = layers.reduce((total, layer) => total + layer.amount, 0)
  const forecast = layers.slice(0, counted + 1).reduce((total, layer) => total + layer.amount, 0)
  const gap = quota - forecast
  const shade = (i: number) => alpha('var(--tile-accent)', SHADES[Math.min(i, SHADES.length - 1)] * (i <= counted ? 1 : 0.6))

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} data-slot="sales-forecast-card" className={cn(tall ? 'gap-3' : 'gap-5', className)} {...props}>
      <div className={cn('flex justify-between', tall ? 'flex-col gap-1' : 'items-start gap-4')}>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm text-(--tile-soft)">{[title, period].filter(Boolean).join(' · ')}</span>
          <span className={cn('text-3xl font-bold tracking-tight tabular-nums', !tall && 'sm:text-4xl')} aria-live="polite">
            {money(forecast)}
          </span>
        </div>
        <div className={cn('flex shrink-0', tall ? 'items-baseline gap-2' : 'flex-col items-end')}>
          <span className="text-sm text-(--tile-soft)">{gap > 0 ? '还差' : '超出'}</span>
          <span className={cn('font-semibold tabular-nums', tall ? 'text-base' : 'text-xl tracking-tight', gap > 0 && 'text-glaze-coral-700')}>
            {money(Math.abs(gap))}
          </span>
        </div>
      </div>

      <BarChart
        aria-label={title}
        data={[{ title, ...Object.fromEntries(layers.map((layer, i) => [`l${i}`, layer.amount])) }]}
        xKey="title"
        series={layers.map((layer, i) => ({ dataKey: `l${i}`, label: layer.label, color: shade(i) }))}
        orientation="horizontal"
        stacked
        radius={4}
        showGrid={false}
        showXAxis={false}
        valueDomain={[0, Math.max(sum, quota) * 1.04]}
        referenceLine={{ value: quota, color: 'var(--tile-ink)' }}
        valueFormatter={(value) => money(Number(value))}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        className={tall ? 'h-10' : 'h-14'}
      />

      <div className="-mx-3 flex flex-1 flex-col justify-around gap-1">
        {layers.map((layer, i) => (
          <button
            key={layer.label}
            type="button"
            aria-pressed={i <= counted}
            onClick={() => {
              setCounted(i)
              onLayerChange?.(i)
            }}
            className={cn(
              'glaze-focus flex cursor-pointer items-center gap-3 rounded-control px-3 text-start text-sm hover:bg-(--tile-track)/50',
              tall ? 'min-h-11' : 'min-h-12',
              i > counted && 'text-(--tile-soft)',
            )}
          >
            <span aria-hidden className="size-3 shrink-0 rounded-[4px]" style={{ backgroundColor: shade(i) }} />
            <span className="min-w-0 flex-1 truncate font-medium">{layer.label}</span>
            {layer.deals !== undefined && !tall && <span className="shrink-0 text-(--tile-soft)">{layer.deals} 单</span>}
            <span className={cn('shrink-0 text-end font-semibold tabular-nums', tall ? 'text-sm' : 'w-28 text-base')}>{money(layer.amount)}</span>
          </button>
        ))}
        <span className={cn('flex items-center gap-3 px-3 text-sm', tall ? 'min-h-11' : 'min-h-12')}>
          <span aria-hidden className="h-3.5 w-3 shrink-0 border-s-2 border-dashed border-(--tile-ink) ms-1 -me-1" />
          <span className="min-w-0 flex-1 truncate font-medium">目标</span>
          <span className={cn('font-semibold tabular-nums', !tall && 'text-base')}>{money(quota)}</span>
        </span>
      </div>
    </Tile>
  )
}
