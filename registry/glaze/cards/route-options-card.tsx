import * as React from 'react'
import { BicycleIcon, BusIcon, CarProfileIcon, PersonSimpleWalkIcon, SubwayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface RouteOptionsCardProps extends CardTileProps<'t' | 'l'> {
  /** Where the trip starts */
  from: string
  /** Where it ends */
  to: string
  /** Ways to get there */
  routes: RouteOption[]
  /** Id of the route selected at first; the fastest one by default */
  defaultRoute?: string
  /** Called with the selected route when the go button is clicked */
  onStart?: (route: RouteOption) => void
}

export type RouteLegKind = 'walk' | 'metro' | 'bus' | 'car' | 'bike'

export interface RouteOption {
  id: string
  /** Arrival time */
  arriveAt: string
  /** Fare or fuel cost */
  cost?: string
  /** Parts of the trip in order */
  legs: RouteLeg[]
}

export interface RouteLeg {
  kind: RouteLegKind
  minutes: number
  /** Line number or road */
  name?: string
}

const KINDS: Record<RouteLegKind, { icon: typeof BusIcon; label: string; hue?: Hue }> = {
  walk: { icon: PersonSimpleWalkIcon, label: '步行' },
  metro: { icon: SubwayIcon, label: '地铁', hue: 'periwinkle' },
  bus: { icon: BusIcon, label: '公交', hue: 'mint' },
  car: { icon: CarProfileIcon, label: '驾车', hue: 'peach' },
  bike: { icon: BicycleIcon, label: '骑行', hue: 'aqua' },
}

const minutesOf = (route: RouteOption) => route.legs.reduce((sum, leg) => sum + leg.minutes, 0)

/** All bars share one time scale, so a shorter bar is a faster trip. */
export function RouteOptionsCard({
  from,
  to,
  routes,
  defaultRoute,
  onStart,
  size = 't',
  tone = 'white',
  className,
  ...props
}: RouteOptionsCardProps) {
  const theme = TILE_THEMES[tone]
  const [selected, setSelected] = React.useState(() => defaultRoute ?? [...routes].sort((a, b) => minutesOf(a) - minutesOf(b))[0]?.id)
  const longest = Math.max(...routes.map(minutesOf))
  const route = routes.find((r) => r.id === selected)

  return (
    <Tile size={size} tone={tone} data-slot="route-options-card" className={cn('gap-4', className)} {...props}>
      <div className="flex flex-col">
        <span className="truncate text-sm text-(--tile-soft)">{from}</span>
        <span className="truncate text-xl font-semibold tracking-tight">{to}</span>
      </div>

      <div className="-mx-3 flex flex-1 flex-col justify-around gap-1">
        {routes.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === selected}
            onClick={() => setSelected(r.id)}
            className="glaze-focus flex cursor-pointer flex-col gap-2 rounded-inner p-3 text-start hover:bg-(--tile-track)/50 aria-pressed:bg-(--tile-track)/80"
          >
            <span className="flex w-full items-baseline justify-between gap-2">
              <span className="text-lg font-semibold tabular-nums">{minutesOf(r)} 分钟</span>
              <span className="truncate text-xs text-(--tile-soft) tabular-nums">{[r.cost, `${r.arriveAt} 到`].filter(Boolean).join(' · ')}</span>
            </span>
            <span className="flex h-7 gap-0.5" style={{ width: `${(minutesOf(r) / longest) * 100}%` }}>
              {r.legs.map((leg, i) => {
                const { icon: Icon, label, hue } = KINDS[leg.kind]
                return (
                  <span
                    key={i}
                    title={`${label} ${leg.minutes} 分钟`}
                    className={cn('flex min-w-6 items-center justify-center gap-1 overflow-hidden rounded-thumb text-xs', !hue && 'bg-(--tile-ink)/10')}
                    style={{ flex: `${leg.minutes} 1 0`, ...(hue && { backgroundColor: HUE_PALETTES[hue][300], color: HUE_PALETTES[hue][900] }) }}
                  >
                    <Icon size={15} aria-hidden className="shrink-0" />
                    <span className="sr-only">
                      {label} {leg.minutes} 分钟
                    </span>
                    {leg.name && <span className="truncate">{leg.name}</span>}
                  </span>
                )
              })}
            </span>
          </button>
        ))}
      </div>

      <Button variant={theme.dark ? 'dark-surface' : 'primary'} onClick={() => route && onStart?.(route)}>
        出发
      </Button>
    </Tile>
  )
}
