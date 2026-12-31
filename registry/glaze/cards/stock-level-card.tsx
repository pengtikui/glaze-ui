import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface StockLevelCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Stock items listed top to bottom */
  items: StockLevelItem[]
  /** Called when an item is reordered */
  onReorder?: (item: StockLevelItem) => void
}

export interface StockLevelItem {
  name: string
  /** Stock keeping unit, not shown in `t` */
  sku: string
  /** Units on hand */
  stock: number
  /** Units below which it should be reordered */
  safety: number
  /** Units the shelf can hold */
  capacity: number
  /** Units sold per day, used to estimate how long the stock lasts */
  dailySales: number
}

export function StockLevelCard({
  title = '库存',
  items,
  onReorder,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: StockLevelCardProps) {
  const theme = TILE_THEMES[tone]
  const [ordered, setOrdered] = React.useState<string[]>([])
  const low = items.filter((item) => item.stock < item.safety).length

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} data-slot="stock-level-card" className={cn('justify-start gap-5', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-lg font-semibold">{title}</span>
        <span className="text-sm text-(--tile-soft)">{low > 0 ? `${low} 件低于安全库存` : '库存充足'}</span>
      </div>

      <ul className={cn('m-0 flex flex-1 list-none flex-col justify-between p-0', tall ? 'gap-2' : 'gap-4')}>
        {items.map((item) => {
          const short = item.stock < item.safety
          const days = item.dailySales > 0 ? Math.floor(item.stock / item.dailySales) : undefined
          const action = (
            <span className={cn('flex shrink-0 justify-end', !tall && 'w-20')}>
              {short ? (
                <Button
                  size="sm"
                  variant={theme.dark ? 'dark-surface' : 'secondary'}
                  disabled={ordered.includes(item.sku)}
                  onClick={() => {
                    setOrdered((prev) => [...prev, item.sku])
                    onReorder?.(item)
                  }}
                >
                  {ordered.includes(item.sku) ? '已补货' : '补货'}
                </Button>
              ) : (
                <span className="text-xs text-(--tile-soft)">{days !== undefined && `可卖 ${days} 天`}</span>
              )}
            </span>
          )
          return (
            <li key={item.sku} className="flex items-center gap-4">
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="truncate text-sm font-medium">{item.name}</span>
                    {!tall && <span className="shrink-0 font-glaze-mono text-xs text-(--tile-soft)">{item.sku}</span>}
                  </span>
                  <span className="shrink-0 text-sm">
                    <span className="font-semibold">{item.stock}</span>
                    <span className="text-(--tile-soft)"> 件</span>
                  </span>
                </span>
                <span className={tall ? 'flex items-center gap-3' : 'contents'}>
                  <span className={cn('relative h-2 rounded-full bg-(--tile-track)', tall && 'flex-1')}>
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${Math.min(100, (item.stock / item.capacity) * 100)}%`,
                        backgroundColor: short ? HUE_PALETTES.coral[500] : 'var(--tile-accent)',
                      }}
                    />
                    <span
                      className="absolute -inset-y-0.5 w-0.5 -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-(--tile-ink)"
                      style={{ insetInlineStart: `${(item.safety / item.capacity) * 100}%` }}
                      role="img"
                      aria-label={`安全库存 ${item.safety}`}
                    />
                  </span>
                  {tall && action}
                </span>
              </span>
              {!tall && action}
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}
