import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface ShiftRosterCardProps extends CardTileProps<'f'> {
  /** Heading of the card */
  title: string
  /** Column heads of the week */
  days: { label: string; date: string }[]
  /** Index of today in `days` */
  today?: number
  /** Kinds of shift, keyed by the code used in the rows */
  shifts: Record<string, ShiftKind>
  /** One row per person; a missing code is a day off */
  staff: ShiftRosterRow[]
}

export interface ShiftKind {
  label: string
  /** Working hours, such as `9–17` */
  hours: string
  hue: Hue
}

export interface ShiftRosterRow {
  name: string
  initials: string
  hue?: Hue
  /** Shift code per day */
  shifts: (string | null)[]
}

export function ShiftRosterCard({
  title,
  days,
  today,
  shifts,
  staff,
  size = 'f',
  tone = 'white',
  className,
  ...props
}: ShiftRosterCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="shift-roster-card" className={cn('gap-5', className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-lg font-semibold">{title}</span>
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sm text-(--tile-soft)">
          {Object.entries(shifts).map(([code, kind]) => (
            <li key={code} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: HUE_PALETTES[kind.hue][500] }} />
              {kind.label} {kind.hours}
            </li>
          ))}
        </ul>
      </div>

      <div className="-mx-6 overflow-x-auto px-6">
        <table className="w-full min-w-180 table-fixed border-separate border-spacing-1 text-sm">
          <colgroup>
            <col className="w-36" />
          </colgroup>
          <thead>
            <tr>
              <td />
              {days.map((d, i) => (
                <th key={d.date} scope="col" className="pb-1.5 text-center font-normal">
                  <span className={cn('block', i === today ? 'font-semibold' : 'text-(--tile-soft)')}>{d.label}</span>
                  <span className="block text-xs text-(--tile-soft)">{d.date}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((row) => (
              <tr key={row.name}>
                <th scope="row" className="pe-3 text-start font-medium">
                  <span className="flex items-center gap-2.5">
                    <Avatar hue={row.hue} size="sm">
                      <AvatarFallback>{row.initials}</AvatarFallback>
                    </Avatar>
                    <span className="truncate">{row.name}</span>
                  </span>
                </th>
                {days.map((d, i) => {
                  const kind = shifts[row.shifts[i] ?? '']
                  return (
                    <td key={d.date} className="p-0">
                      <span
                        className={cn(
                          'grid h-10 place-items-center rounded-item font-medium',
                          !kind && 'bg-(--tile-track)/40 font-normal text-(--tile-soft)',
                        )}
                        style={
                          kind && {
                            backgroundColor: HUE_PALETTES[kind.hue][100],
                            color: HUE_PALETTES[kind.hue][700],
                          }
                        }
                      >
                        {kind ? kind.label : '休'}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
