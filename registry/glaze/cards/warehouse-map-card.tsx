import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface WarehouseMapCardProps extends CardTileProps<'l' | 'f'> {
  /** Warehouse name */
  name: string
  /** Aisles shown side by side, left to right */
  aisles: WarehouseAisle[]
  /** Bin selected at first, e.g. `B-04` */
  defaultBin?: string
  /** Called with the bin id and fill when a bin is clicked, including to deselect it */
  onBinChange?: (bin: string, fill: number) => void
}

export interface WarehouseAisle {
  /** Aisle letter */
  label: string
  /** How full each bin is, 0 to 100; two rows back to back */
  bins: readonly number[]
}

/** Quiet when there is room, loud when a bin is close to full */
function binColor(fill: number) {
  if (fill >= 95) return HUE_PALETTES.coral[500]
  if (fill >= 70) return HUE_PALETTES.aqua[700]
  if (fill >= 40) return HUE_PALETTES.aqua[500]
  if (fill > 0) return HUE_PALETTES.aqua[300]
  return 'transparent'
}

/** Shelves seen from above. */
export function WarehouseMapCard({
  name,
  aisles,
  defaultBin,
  onBinChange,
  size = 'l',
  tone = 'aqua',
  className,
  ...props
}: WarehouseMapCardProps) {
  const theme = TILE_THEMES[tone]
  const [selected, setSelected] = React.useState(defaultBin)
  const bins = aisles.flatMap((aisle) => aisle.bins.map((fill, i) => ({ id: `${aisle.label}-${String(i + 1).padStart(2, '0')}`, fill })))
  const current = bins.find((bin) => bin.id === selected)
  const average = Math.round(bins.reduce((sum, bin) => sum + bin.fill, 0) / bins.length)

  return (
    <Tile size={size} tone={tone} data-slot="warehouse-map-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-sm text-(--tile-soft)">{current ? current.id : name}</span>
          <span className="text-4xl font-bold tracking-tight tabular-nums" aria-live="polite">
            {current ? current.fill : average}%
          </span>
        </div>
        <span className="flex items-center gap-3 text-xs text-(--tile-soft)">
          {[
            ['空', 0],
            ['有余', 50],
            ['快满', 80],
            ['已满', 100],
          ].map(([label, fill]) => (
            <span key={label} className="flex items-center gap-1">
              <span className="size-2.5 rounded-xs" style={{ backgroundColor: binColor(Number(fill)), boxShadow: fill === 0 ? `inset 0 0 0 1.5px ${theme.mutedBar}` : undefined }} />
              {label}
            </span>
          ))}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 justify-between gap-3">
        {aisles.map((aisle) => (
          <div key={aisle.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div className="grid w-full flex-1 grid-cols-2 gap-0.5 rounded-item bg-(--tile-ink)/10 p-1" style={{ gridAutoRows: 'minmax(20px, 1fr)' }}>
              {aisle.bins.map((fill, i) => {
                const id = `${aisle.label}-${String(i + 1).padStart(2, '0')}`
                const active = id === selected
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={`${id} ${fill}%`}
                    aria-pressed={active}
                    onClick={() => {
                      setSelected(active ? undefined : id)
                      onBinChange?.(id, fill)
                    }}
                    className="cursor-pointer rounded-xs outline-none hover:brightness-90 focus-visible:ring-2 focus-visible:ring-(--tile-ink) aria-pressed:ring-3 aria-pressed:ring-(--tile-ink)"
                    style={{ backgroundColor: binColor(fill), boxShadow: fill === 0 && !active ? `inset 0 0 0 1.5px ${theme.mutedBar}` : undefined }}
                  />
                )
              })}
            </div>
            <span className="text-sm font-semibold">{aisle.label}</span>
          </div>
        ))}
      </div>
      <div aria-hidden className="-mx-6 -mb-6 flex h-9 items-center justify-around bg-(--tile-ink)/10 text-xs text-(--tile-soft)">
        <span>入库口</span>
        <span className="h-0 w-1/3 border-t-2 border-dashed border-(--tile-accent)" />
        <span>出库口</span>
      </div>
    </Tile>
  )
}
