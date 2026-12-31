import * as React from 'react'
import { ElevatorIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface FloorDirectoryCardProps extends CardTileProps<'t' | 'l'> {
  /** Building name */
  building: string
  /** Floors from top to bottom */
  floors: DirectoryFloor[]
  /** Label of the floor you are on */
  defaultFloor?: string
  /** Called when a floor is picked */
  onFloorChange?: (floor: DirectoryFloor) => void
}

export interface DirectoryFloor {
  /** `5F`, `B1` */
  label: string
  name: string
  /** Shops shown while the floor is picked */
  shops: string[]
  hue: Hue
}

/** The floors stack up as a building; the lift rides to the one you pick. */
export function FloorDirectoryCard({
  building,
  floors,
  defaultFloor,
  onFloorChange,
  size = 't',
  tone = 'sky',
  className,
  ...props
}: FloorDirectoryCardProps) {
  const [current, setCurrent] = React.useState(defaultFloor ?? floors.at(-1)?.label)

  return (
    <Tile size={size} tone={tone} data-slot="floor-directory-card" className={cn('gap-4 px-5 pb-0', className)} {...props}>
      <span className="font-glaze-display text-xl font-semibold">{building}</span>
      <ol className="m-0 flex flex-1 list-none flex-col gap-1 p-0">
        {floors.map((floor, i) => {
          const palette = HUE_PALETTES[floor.hue]
          const active = floor.label === current
          return (
            <li key={floor.label} className={cn('flex transition-[flex-grow] duration-300 motion-reduce:transition-none', active ? 'grow-3' : 'grow')}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCurrent(floor.label)
                  onFloorChange?.(floor)
                }}
                className={cn(
                  'flex min-h-11 w-full cursor-pointer items-center gap-3 px-3 py-2 text-start outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  i === 0 && 'rounded-t-overlay',
                )}
                style={{ backgroundColor: palette[active ? 300 : 100], color: palette[900] }}
              >
                <span className="w-8 shrink-0 font-glaze-display text-lg font-semibold tabular-nums">{floor.label}</span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{floor.name}</span>
                  {active && <span className="line-clamp-2 text-xs" style={{ color: palette[700] }}>{floor.shops.join('、')}</span>}
                </span>
                <span
                  aria-hidden
                  className="flex h-9 w-7 shrink-0 items-center justify-center rounded-thumb"
                  style={active ? { backgroundColor: palette[900], color: palette[100] } : { boxShadow: `inset 0 0 0 1.5px ${palette[300]}` }}
                >
                  {active && <ElevatorIcon size={16} weight="fill" />}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </Tile>
  )
}
