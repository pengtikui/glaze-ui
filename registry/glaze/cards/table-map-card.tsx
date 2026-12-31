import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { glass, HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface TableMapCardProps extends CardTileProps<'t' | 'l'> {
  /** Dining room shown */
  room: string
  /** Tables and where they stand */
  tables: DiningTable[]
  /** Id of the table selected at first */
  defaultTable?: string
  /** Called with the table when its next step is confirmed: seat, clear or free it */
  onAdvance?: (table: DiningTable) => void
}

export type DiningTableStatus = 'free' | 'seated' | 'dirty'

export interface DiningTable {
  /** Table number */
  id: string
  seats: number
  /** Center of the table in percent of the room */
  x: number
  y: number
  status: DiningTableStatus
  /** Minutes the guests have been there */
  minutes?: number
}

const NEXT: Record<DiningTableStatus, { status: DiningTableStatus; action: string }> = {
  free: { status: 'seated', action: '入座' },
  seated: { status: 'dirty', action: '离店' },
  dirty: { status: 'free', action: '清好了' },
}

const STATUS: Record<DiningTableStatus, string> = { free: '空', seated: '用餐', dirty: '待清台' }

/** The room from above. Big tables seat more; pick one to move it to its next step. */
export function TableMapCard({
  room,
  tables: initial,
  defaultTable,
  onAdvance,
  size = 'l',
  tone = 'lemon',
  className,
  ...props
}: TableMapCardProps) {
  const theme = TILE_THEMES[tone]
  const [tables, setTables] = React.useState(initial)
  const [selected, setSelected] = React.useState(defaultTable ?? initial[0]?.id)
  const table = tables.find((t) => t.id === selected)
  const free = tables.filter((t) => t.status === 'free')
  const look: Record<DiningTableStatus, React.CSSProperties> = {
    free: { backgroundColor: theme.id === 'white' ? theme.track : theme.dark ? theme.mutedBar : glass(0.95), color: theme.ink },
    seated: { backgroundColor: theme.ink, color: theme.onInk },
    dirty: { backgroundColor: HUE_PALETTES.coral[300], color: HUE_PALETTES.coral[900] },
  }

  const advance = (t: DiningTable) => {
    const status = NEXT[t.status].status
    const next = { ...t, status, minutes: status === 'seated' ? 0 : undefined }
    setTables(tables.map((other) => (other.id === t.id ? next : other)))
    onAdvance?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="table-map-card" className={cn('gap-4', className)} {...props}>
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div className="flex flex-col">
          <span className="text-sm text-(--tile-soft)">{room} · 空桌</span>
          <span className="text-4xl font-bold tracking-tight tabular-nums">
            {free.length}
            <span className="text-lg font-semibold text-(--tile-soft)"> / {tables.length}</span>
          </span>
        </div>
        <span className="flex gap-3 text-xs">
          {(Object.keys(STATUS) as DiningTableStatus[]).map((status) => (
            <span key={status} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={look[status]} />
              {STATUS[status]}
            </span>
          ))}
        </span>
      </div>

      <div dir="ltr" className="relative min-h-60 flex-1 rounded-inner bg-(--tile-ink)/6">
        {tables.map((t) => {
          const round = t.seats <= 2
          const chairs = Math.ceil(t.seats / 2)
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === selected}
              onClick={() => setSelected(t.id)}
              className="glaze-focus group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-0.5 rounded-control"
              style={{ left: `${t.x}%`, top: `${t.y}%`, width: `${10 + chairs * 2.8}%` }}
            >
              {[0, 1].map((side) => (
                <span key={side} aria-hidden className={cn('flex w-full justify-evenly', side === 1 && 'order-3')}>
                  {Array.from({ length: side === 0 ? chairs : t.seats - chairs }, (_, i) => (
                    <span key={i} className="h-1.5 w-1/6 min-w-2.5 rounded-full bg-(--tile-ink)/25" />
                  ))}
                </span>
              ))}
              <span
                className={cn(
                  'order-2 flex h-12 w-full flex-col items-center justify-center transition-colors group-aria-pressed:outline-2 group-aria-pressed:outline-offset-2 group-aria-pressed:outline-(--tile-ink)',
                  round ? 'max-w-12 rounded-full' : 'rounded-control',
                )}
                style={look[t.status]}
              >
                <span className="text-sm leading-4 font-semibold">{t.id}</span>
                <span className="sr-only">{` 桌，${t.seats} 人，${STATUS[t.status]} `}</span>
                {t.status === 'seated' && t.minutes !== undefined && (
                  <span className="text-2xs tabular-nums">
                    {t.minutes}
                    <span aria-hidden>′</span>
                    <span className="sr-only"> 分钟</span>
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {table && (
        <div className="flex items-center justify-between gap-3">
          <span className="text-base font-semibold" aria-live="polite">
            {table.id}
            <span className="font-normal text-(--tile-soft)">
              {' '}
              · {table.seats} 人桌
              {table.status === 'seated' && ` · 已坐 ${table.minutes ?? 0} 分钟`}
            </span>
          </span>
          <Button size="sm" variant={theme.dark ? 'dark-surface' : 'primary'} onClick={() => advance(table)}>
            {NEXT[table.status].action}
          </Button>
        </div>
      )}
    </Tile>
  )
}
