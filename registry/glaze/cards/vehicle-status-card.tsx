import * as React from 'react'
import { LockSimpleIcon, LockSimpleOpenIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export type VehicleCorner = 'front-left' | 'front-right' | 'rear-left' | 'rear-right'

export interface VehicleStatusCardProps extends CardTileProps<'t' | 'l'> {
  /** Name of the car */
  name: string
  /** License plate */
  plate?: string
  /** Distance the car can still go, in km */
  range: number
  /** Battery or fuel level, 0 to 100 */
  level: number
  /** Tire pressure per wheel, in bar */
  tires: Record<VehicleCorner, number>
  /** Normal tire pressure; wheels outside it are marked */
  tireRange?: [low: number, high: number]
  /** Doors that stand open */
  openDoors?: VehicleCorner[]
  /** Other readings, such as mileage and cabin temperature */
  stats?: { label: string; value: string }[]
  /** Whether the car is locked at first */
  defaultLocked?: boolean
  /** Called with the new state when the lock button is clicked */
  onLockedChange?: (locked: boolean) => void
}

const CORNERS: Record<VehicleCorner, { label: string; wheel: [number, number]; door: string; text: string }> = {
  'rear-left': { label: '左后', wheel: [58, 12], door: 'M176 24L132 -10', text: 'top-0 start-[12%]' },
  'front-left': { label: '左前', wheel: [292, 12], door: 'M250 24L206 -10', text: 'top-0 end-[8%]' },
  'rear-right': { label: '右后', wheel: [58, 156], door: 'M176 156L132 190', text: 'bottom-0 start-[12%]' },
  'front-right': { label: '右前', wheel: [292, 156], door: 'M250 156L206 190', text: 'bottom-0 end-[8%]' },
}

/** The car from above, facing right: tire pressure at each wheel, open doors swung out. */
export function VehicleStatusCard({
  name,
  plate,
  range,
  level,
  tires,
  tireRange = [2.3, 2.7],
  openDoors = [],
  stats = [],
  defaultLocked = false,
  onLockedChange,
  size = 'l',
  tone = 'sky-dark',
  className,
  ...props
}: VehicleStatusCardProps) {
  const theme = TILE_THEMES[tone]
  const [locked, setLocked] = React.useState(defaultLocked)
  const low = (corner: VehicleCorner) => tires[corner] < tireRange[0] || tires[corner] > tireRange[1]
  const corners = Object.keys(CORNERS) as VehicleCorner[]
  const warning = theme.dark ? 'var(--glaze-coral-300)' : 'var(--glaze-coral-700)'

  return (
    <Tile size={size} tone={tone} data-slot="vehicle-status-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{name}</span>
          {plate && <span className="truncate text-sm text-(--tile-soft)">{plate}</span>}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="text-3xl leading-8 font-bold tracking-tight tabular-nums">
            {range}
            <span className="ms-1 text-sm font-normal tracking-normal text-(--tile-soft)">公里</span>
          </span>
          <Progress value={level} size="sm" aria-label="剩余" className="w-28" />
        </div>
      </div>

      <div dir="ltr" className="relative mx-auto my-auto w-full max-w-110 py-7">
        <svg viewBox="0 -16 400 212" aria-hidden className="block w-full">
          {corners.map((corner) => {
            const [x, y] = CORNERS[corner].wheel
            return <rect key={corner} x={x} y={y} width="52" height="12" rx="5" fill={low(corner) ? 'var(--glaze-coral-500)' : theme.ink} opacity={low(corner) ? 1 : 0.45} />
          })}
          <path d="M42 20H318C372 22 392 48 392 90S372 158 318 160H42C18 156 8 130 8 90S18 24 42 20Z" fill={theme.ink} />
          <path d="M258 38C286 58 286 122 258 142L224 130C238 108 238 72 224 50Z" fill={theme.bg} opacity="0.82" />
          <path d="M66 46C54 70 54 110 66 134L92 126C86 104 86 76 92 54Z" fill={theme.bg} opacity="0.82" />
          <path d="M100 32H238L216 44H112ZM100 148H238L216 136H112Z" fill={theme.bg} opacity="0.82" />
          <path d="M372 44C382 56 386 68 387 78L376 72C374 62 370 54 364 48ZM372 136C382 124 386 112 387 102L376 108C374 118 370 126 364 132Z" fill={theme.accent} />
          <path d="M252 20L262 8H274L270 20ZM252 160L262 172H274L270 160Z" fill={theme.ink} />
          {openDoors.map((corner) => (
            <path key={corner} d={CORNERS[corner].door} stroke="var(--glaze-coral-500)" strokeWidth="9" strokeLinecap="round" />
          ))}
        </svg>
        {corners.map((corner) => (
          <span key={corner} className={cn('absolute flex items-baseline gap-1.5 text-sm tabular-nums', CORNERS[corner].text)}>
            <span className="text-xs text-(--tile-soft)">{CORNERS[corner].label}</span>
            <span className="font-semibold" style={low(corner) ? { color: warning } : undefined}>
              {tires[corner].toFixed(1)}
            </span>
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <dl className="m-0 flex gap-6">
          {[...stats, { label: '车门', value: openDoors.length > 0 ? `${openDoors.map((d) => CORNERS[d].label).join('、')}未关` : '已关好' }].map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="text-xs text-(--tile-soft)">{s.label}</dt>
              <dd className="m-0 text-sm font-medium tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
        <Button
          variant={theme.dark ? 'dark-surface' : 'primary'}
          disabled={openDoors.length > 0 && !locked}
          onClick={() => {
            setLocked(!locked)
            onLockedChange?.(!locked)
          }}
        >
          {locked ? <LockSimpleIcon size={18} weight="fill" /> : <LockSimpleOpenIcon size={18} />}
          {locked ? '解锁' : '上锁'}
        </Button>
      </div>
    </Tile>
  )
}
