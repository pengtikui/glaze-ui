import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface SeatMapCardProps extends CardTileProps<'l'> {
  /** Show or film name */
  title: string
  /** Time and hall */
  subtitle?: string
  /** Number of rows */
  rows: number
  /** Seats per row, split into blocks by the aisles, such as `[2, 6, 2]` */
  blocks: number[]
  /** Seats already sold, as `row-seat` counted from 1 */
  taken?: string[]
  /** Most seats one order can hold */
  maxSeats?: number
  /** Price per seat */
  price: number
  /** Currency sign shown before the total */
  currency?: string
  /** Seats selected at first, as `row-seat` counted from 1 */
  defaultSelected?: string[]
  /** Called with the selected seats when the confirm button is clicked */
  onConfirm?: (seats: string[]) => void
}

export function SeatMapCard({
  title,
  subtitle,
  rows,
  blocks,
  taken = [],
  maxSeats = 4,
  price,
  currency = '¥',
  defaultSelected = [],
  onConfirm,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: SeatMapCardProps) {
  const theme = TILE_THEMES[tone]
  const [selected, setSelected] = React.useState(defaultSelected)
  const sold = new Set(taken)

  const toggle = (seat: string) =>
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : prev.length < maxSeats ? [...prev, seat] : prev,
    )

  return (
    <Tile size={size} tone={tone} data-slot="seat-map-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{title}</span>
          {subtitle && <span className="truncate text-sm text-(--tile-soft)">{subtitle}</span>}
        </div>
        <ul className="m-0 flex shrink-0 list-none gap-3 p-0 pt-1.5 text-xs text-(--tile-soft)">
          {(
            [
              ['可选', 'ring-1 ring-(--tile-soft)/50 ring-inset'],
              ['已选', 'bg-(--tile-accent)'],
              ['已售', 'bg-(--tile-track)'],
            ] as const
          ).map(([label, look]) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className={cn('size-3 rounded-[4px]', look)} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-x-auto">
        <span aria-hidden className="h-1.5 w-3/5 rounded-full bg-(--tile-track)" />
        <div className="flex flex-col gap-1.5">
          {Array.from({ length: rows }, (_, r) => {
            let seatNo = 0
            return (
              <div key={r} className="flex items-center gap-4">
                <span className="w-3 text-end text-2xs text-(--tile-soft)">{r + 1}</span>
                {blocks.map((count, b) => (
                  <span key={b} className="flex gap-1.5">
                    {Array.from({ length: count }, () => {
                      seatNo += 1
                      const seat = `${r + 1}-${seatNo}`
                      const isSelected = selected.includes(seat)
                      return (
                        <button
                          key={seat}
                          type="button"
                          disabled={sold.has(seat)}
                          aria-pressed={isSelected}
                          aria-label={`${r + 1} 排 ${seatNo} 座`}
                          onClick={() => toggle(seat)}
                          className={cn(
                            'glaze-hit-area [--glaze-hit-size:30px] size-6 cursor-pointer rounded-thumb outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-1',
                            sold.has(seat)
                              ? 'cursor-default bg-(--tile-track)'
                              : isSelected
                                ? 'bg-(--tile-accent)'
                                : 'ring-1 ring-(--tile-soft)/50 ring-inset hover:bg-(--tile-accent)/20',
                          )}
                        />
                      )
                    })}
                  </span>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="min-w-0 truncate text-sm text-(--tile-soft)">
          {selected.length
            ? selected
                .map((seat) => {
                  const [row, no] = seat.split('-')
                  return `${row} 排 ${no} 座`
                })
                .join('、')
            : `最多选 ${maxSeats} 个`}
        </span>
        <Button
          variant={theme.dark ? 'dark-surface' : 'primary'}
          disabled={selected.length === 0}
          onClick={() => onConfirm?.(selected)}
        >
          {selected.length ? `确认 ${currency}${(selected.length * price).toLocaleString('en-US')}` : '确认'}
        </Button>
      </div>
    </Tile>
  )
}
