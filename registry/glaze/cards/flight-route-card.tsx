import { AirplaneTiltIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface FlightRouteCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Flight number */
  flightNo: string
  /** Departure airport code, e.g. PEK */
  fromCode: string
  /** Departure city */
  fromCity: string
  /** Arrival airport code */
  toCode: string
  /** Arrival city */
  toCity: string
  /** Formatted departure time */
  departTime: string
  /** Formatted arrival time */
  arriveTime: string
  /** Boarding gate */
  gate: string
  /** Card background */
  tone?: TileTone
}

export function FlightRouteCard({
  flightNo,
  fromCode,
  fromCity,
  toCode,
  toCity,
  departTime,
  arriveTime,
  gate,
  tone = 'sky-dark',
  size = 'w',
  className,
  ...props
}: FlightRouteCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="flight-route-card" {...props}>
      <div className="flex items-center justify-between text-xs" style={{ color: theme.soft }}>
        <span className="font-glaze-mono font-bold" style={{ color: theme.ink }}>
          {flightNo}
        </span>
        <span>登机口 {gate}</span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="shrink-0">
          <div className="font-glaze-display text-3xl leading-none font-bold">
            {fromCode}
          </div>
          <div className="mt-1 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
            {fromCity} · {departTime}
          </div>
        </div>
        <div className="flex flex-1 items-center gap-2">
          <div className="h-px flex-1 border-t border-dashed" style={{ borderColor: theme.divider }} />
          <AirplaneTiltIcon size={20} weight="fill" className="shrink-0" style={{ color: theme.accent }} />
          <div className="h-px flex-1 border-t border-dashed" style={{ borderColor: theme.divider }} />
        </div>
        <div className="shrink-0 text-end">
          <div className="font-glaze-display text-3xl leading-none font-bold">
            {toCode}
          </div>
          <div className="mt-1 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
            {toCity} · {arriveTime}
          </div>
        </div>
      </div>
    </Tile>
  )
}
