import * as React from 'react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface TripItineraryCardProps extends CardTileProps<'t' | 'l'> {
  /** Trip name */
  title: string
  /** Dates and number of travelers */
  subtitle?: string
  /** Days of the trip, one tab each */
  days: TripDay[]
}

export interface TripDay {
  /** Short label on the tab, such as `Fri` */
  label: string
  stops: TripStop[]
}

export interface TripStop {
  time: string
  title: string
  /** Address, booking or other detail */
  detail?: string
  icon: React.ReactNode
  hue?: Hue
}

export function TripItineraryCard({
  title,
  subtitle,
  days,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: TripItineraryCardProps) {
  const theme = TILE_THEMES[tone]
  const [day, setDay] = React.useState('0')

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} data-slot="trip-itinerary-card" className={cn('justify-start', tall ? 'gap-4' : 'gap-5', className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xl font-semibold tracking-tight">{title}</span>
          {subtitle && <span className="truncate text-sm text-(--tile-soft)">{subtitle}</span>}
        </div>
        <SegmentedControl
          size="sm"
          dark={theme.dark}
          value={day}
          onValueChange={setDay}
          options={days.map((d, i) => ({ value: String(i), label: d.label }))}
        />
      </div>

      <ol className="m-0 flex list-none flex-col p-0">
        {days[Number(day)]!.stops.map((stop, i, stops) => (
          <li key={`${stop.time}-${stop.title}`} className={cn('flex', tall ? 'gap-3' : 'gap-4')}>
            {!tall && <span className="w-11 shrink-0 pt-2 text-sm text-(--tile-soft)">{stop.time}</span>}
            <span className="flex flex-col items-center">
              <ItemIcon hue={stop.hue}>{stop.icon}</ItemIcon>
              {i < stops.length - 1 && <span className="my-1 w-0.5 flex-1 rounded-full bg-(--tile-track)" />}
            </span>
            <span className={cn('flex min-w-0 flex-1 flex-col pt-0.5', i < stops.length - 1 && (tall ? 'pb-3' : 'pb-6'))}>
              <span className={cn('truncate font-medium', tall ? 'text-sm' : 'text-base')}>{stop.title}</span>
              {(stop.detail || tall) && (
                <span className={cn('text-(--tile-soft)', tall ? 'text-xs text-pretty' : 'truncate text-sm')}>
                  {tall ? [stop.time, stop.detail].filter(Boolean).join(' · ') : stop.detail}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </Tile>
  )
}
