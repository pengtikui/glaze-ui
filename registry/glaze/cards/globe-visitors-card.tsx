import * as React from 'react'
import { cn } from 'cn'
import { Globe, GlobeLabel, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface GlobeVisitorsCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Card title */
  title?: string
  /** People online now; the sum of every place by default */
  total?: number
  /** Where people are. The globe turns to the one that is picked */
  places: GlobeVisitorsPlace[]
  /** Called when a place is picked, or with `null` when it is let go */
  onPlaceChange?: (id: string | null) => void
}

export interface GlobeVisitorsPlace {
  /** Unique place ID */
  id: string
  /** City or region name */
  name: string
  /** Latitude and longitude */
  location: GlobeLocation
  /** People online there */
  visitors: number
}

export function GlobeVisitorsCard({
  title = '实时访客',
  total,
  places,
  onPlaceChange,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: GlobeVisitorsCardProps) {
  const [picked, setPicked] = React.useState<string | null>(null)
  const place = places.find((item) => item.id === picked)
  const most = Math.max(...places.map((item) => item.visitors), 1)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="globe-visitors-card"
      className={cn('@container', className)}
      {...props}
    >
      <div className="flex flex-1 flex-col justify-between gap-4 @sm:flex-row @sm:items-center @sm:gap-5">
        <div className="flex shrink-0 flex-col justify-between gap-5 @sm:w-44 @sm:self-stretch">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-(--tile-soft)">{title}</span>
            <span className="text-5xl font-bold tracking-tight">
              {(total ?? places.reduce((sum, item) => sum + item.visitors, 0)).toLocaleString()}
            </span>
          </div>

          <div className="-mx-3 flex flex-col">
            {places.map((item) => {
              const active = item.id === picked
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    const next = active ? null : item.id
                    setPicked(next)
                    onPlaceChange?.(next)
                  }}
                  className="glaze-hit-area flex h-8 cursor-pointer [--glaze-hit-size:36px] @sm:h-9 items-center justify-between gap-2 rounded-control px-3 text-sm outline-none transition-colors duration-150 hover:bg-(--tile-track)/40 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:bg-(--tile-track)/70"
                >
                  <span className="truncate font-medium">{item.name}</span>
                  <span className="text-(--tile-soft)">{item.visitors.toLocaleString()}</span>
                </button>
              )
            })}
          </div>
        </div>

        <Globe
          location={place?.location ?? null}
          aria-label={title}
          className="mx-auto -mt-8 -mb-26 max-w-104 min-w-0 @sm:-my-6 @sm:-me-8 @sm:flex-1"
        >
          {places.map((item) => (
            <GlobeMarker
              key={item.id}
              location={item.location}
              size={0.02 + 0.04 * Math.sqrt(item.visitors / most)}
            >
              {item === place && <GlobeLabel>{item.name}</GlobeLabel>}
            </GlobeMarker>
          ))}
        </Globe>
      </div>
    </Tile>
  )
}
