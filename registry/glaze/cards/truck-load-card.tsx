import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface TruckLoadCardProps extends CardTileProps<'w' | 'f'> {
  /** License plate */
  plate: string
  /** Loading dock */
  dock: string
  /** Departure time */
  departAt: string
  /** Pallets the truck can take, in two rows */
  capacity: number
  /** Stops in loading order: the first one goes in deepest */
  stops: TruckLoadStop[]
}

export interface TruckLoadStop {
  name: string
  pallets: number
  hue: Hue
}

/** Side view of a truck; every cell is one pallet in the color of its stop. */
export function TruckLoadCard({
  plate,
  dock,
  departAt,
  capacity,
  stops,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: TruckLoadCardProps) {
  const theme = TILE_THEMES[tone]
  const [selected, setSelected] = React.useState<string | null>(null)
  const pallets = stops.flatMap((stop) => Array.from({ length: stop.pallets }, () => stop))
  const columns = Math.ceil(capacity / 2)
  const shown = stops.find((stop) => stop.name === selected)

  return (
    <Tile size={size} tone={tone} data-slot="truck-load-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xl font-semibold tracking-tight">{plate}</span>
        <span className="text-sm text-(--tile-soft) tabular-nums">
          {dock} · {departAt} 发车
        </span>
      </div>

      <div dir="ltr" className="relative flex items-end gap-1.5 pb-5">
        <div className="min-w-0 flex-1 rounded-item bg-(--tile-track) p-1.5">
          <div className="grid grid-flow-col grid-rows-2 gap-1" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {Array.from({ length: capacity }, (_, i) => {
              const stop = pallets[i]
              return (
                <span
                  key={i}
                  className="h-7 rounded-thumb transition-opacity"
                  style={{
                    backgroundColor: stop ? HUE_PALETTES[stop.hue][500] : 'transparent',
                    boxShadow: stop ? undefined : `inset 0 0 0 1.5px ${theme.track}`,
                    opacity: stop && shown && stop !== shown ? 0.25 : 1,
                  }}
                />
              )
            })}
          </div>
        </div>
        <svg viewBox="0 0 62 58" aria-hidden className="h-15 shrink-0">
          <path d="M0 4Q0 0 4 0H36Q40 0 42 4L52 24Q62 27 62 34V54Q62 58 58 58H4Q0 58 0 54Z" fill={theme.ink} />
          <path d="M8 8H33L42 26H8Z" fill={theme.track} />
          <path d="M8 8H33L42 26H8Z" fill={theme.bg} opacity="0.5" />
        </svg>
        <span aria-hidden className="absolute inset-x-6 bottom-0 flex justify-between">
          {[0, 1, 2].map((wheel) => (
            <span key={wheel} className={cn('size-8 rounded-full border-8 border-(--tile-ink) bg-(--tile-bg)', wheel === 1 && 'ml-auto mr-[22%]')} />
          ))}
        </span>
      </div>

      <div className="flex items-center gap-1 overflow-hidden">
        {stops.map((stop) => (
          <button
            key={stop.name}
            type="button"
            aria-pressed={selected === stop.name}
            onClick={() => setSelected(selected === stop.name ? null : stop.name)}
            className="glaze-hit-area flex h-8 min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs outline-none hover:bg-(--tile-track) focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:bg-(--tile-track)"
          >
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: HUE_PALETTES[stop.hue][500] }} />
            <span className="truncate">{stop.name}</span>
            <span className="text-(--tile-soft) tabular-nums">{stop.pallets}</span>
          </button>
        ))}
        <span className="ms-auto shrink-0 text-sm font-medium tabular-nums">
          {pallets.length}/{capacity} 托
        </span>
      </div>
    </Tile>
  )
}
