import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface UnitAvailabilityCardProps extends CardTileProps<'t' | 'l'> {
  /** Building name */
  building: string
  /** Floors from top to bottom */
  floors: BuildingFloor[]
  /** Id of the unit selected at first */
  defaultUnit?: string
  /** Called when a unit is picked */
  onUnitChange?: (unit: BuildingUnit) => void
}

export interface BuildingFloor {
  label: string
  units: BuildingUnit[]
}

export interface BuildingUnit {
  /** Unit number, such as `1202` */
  id: string
  status: 'available' | 'reserved' | 'sold'
  /** Floor area, such as `89 m²` */
  area: string
  price: string
}

const STATUS: Record<BuildingUnit['status'], string> = { available: '在售', reserved: '已订', sold: '已售' }

/** Front of the building; every window is a unit, and the solid ones are still for sale. */
export function UnitAvailabilityCard({
  building,
  floors,
  defaultUnit,
  onUnitChange,
  size = 't',
  tone = 'peach',
  className,
  ...props
}: UnitAvailabilityCardProps) {
  const theme = TILE_THEMES[tone]
  const units = floors.flatMap((floor) => floor.units)
  const [selected, setSelected] = React.useState(defaultUnit ?? units.find((u) => u.status === 'available')?.id)
  const unit = units.find((u) => u.id === selected)
  const fill: Record<BuildingUnit['status'], React.CSSProperties> = {
    available: { backgroundColor: theme.soft, color: theme.onInk },
    reserved: { backgroundColor: theme.mutedBar, color: theme.ink },
    sold: { boxShadow: `inset 0 0 0 1.5px ${theme.track}`, color: theme.soft },
  }

  return (
    <Tile size={size} tone={tone} data-slot="unit-availability-card" className={cn('gap-4 pb-0', className)} {...props}>
      <div className="flex flex-col gap-2">
        <span className="truncate text-base font-semibold">{building}</span>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
          {(Object.keys(STATUS) as BuildingUnit['status'][]).map((status) => (
            <span key={status} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px]" style={fill[status]} />
              {STATUS[status]} {units.filter((u) => u.status === status).length}
            </span>
          ))}
        </div>
      </div>

      {unit && (
        <div className="flex items-end justify-between gap-3" aria-live="polite">
          <div className="flex flex-col">
            <span className="text-3xl font-bold tracking-tight tabular-nums">{unit.id}</span>
            <span className="text-sm text-(--tile-soft)">{unit.area}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-(--tile-soft)">{STATUS[unit.status]}</span>
            <span className="text-base font-semibold tabular-nums">{unit.price}</span>
          </div>
        </div>
      )}

      <div className="-mx-3 flex flex-col gap-1 rounded-t-overlay bg-(--tile-ink)/10 p-3 pb-4">
        {floors.map((floor) => (
          <div key={floor.label} className="flex items-center gap-2">
            <span className="w-6 shrink-0 text-xs text-(--tile-soft) tabular-nums">{floor.label}</span>
            <div className="grid min-w-0 flex-1 auto-cols-fr grid-flow-col gap-1">
              {floor.units.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  aria-label={`${floor.label} ${u.id.slice(-2)} ${STATUS[u.status]}`}
                  aria-pressed={u.id === selected}
                  onClick={() => {
                    setSelected(u.id)
                    onUnitChange?.(u)
                  }}
                  className="glaze-hit-area h-6 cursor-pointer rounded-[5px] text-2xs tabular-nums outline-none [--glaze-hit-size:28px] hover:brightness-95 focus-visible:ring-2 focus-visible:ring-(--tile-ink) aria-pressed:ring-2 aria-pressed:ring-(--tile-ink) aria-pressed:ring-offset-1 aria-pressed:ring-offset-(--tile-bg)"
                  style={fill[u.status]}
                >
                  {u.id.slice(-2)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
