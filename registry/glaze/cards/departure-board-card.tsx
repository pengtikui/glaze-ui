import { AirplaneTakeoffIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES } from '@/lib/tokens'

export interface DepartureBoardCardProps extends Omit<CardTileProps<'f'>, 'tone'> {
  /** Station or terminal */
  title: string
  /** Current time on the board */
  time: string
  /** Rows of the board, top to bottom */
  departures: Departure[]
  /** Letters per destination; shorter names are padded with empty flaps */
  destinationLength?: number
}

export interface Departure {
  time: string
  flight: string
  destination: string
  gate: string
  remark: string
  /** Remark color */
  state?: 'normal' | 'boarding' | 'delayed'
}

const REMARK_COLORS = {
  normal: 'var(--glaze-n0)',
  boarding: HUE_PALETTES.mint[300],
  delayed: HUE_PALETTES.coral[300],
}

/** One cell per letter, split across the middle like the old mechanical boards */
function Flaps({ text, length, delay, color }: { text: string; length?: number; delay: number; color?: string }) {
  const cells = [...text.padEnd(length ?? 0, ' ')]
  return (
    <span className="flex gap-0.5" role="text" aria-label={text}>
      {cells.map((letter, i) => (
        <span
          key={`${i}-${letter}`}
          aria-hidden
          className="relative flex h-9 w-6 items-center justify-center overflow-hidden rounded-xs bg-glaze-n0/12 font-glaze-mono text-lg font-medium transition-[translate,opacity] duration-300 motion-reduce:transition-none starting:-translate-y-4 starting:opacity-0"
          style={{ transitionDelay: `${delay + i * 25}ms`, color }}
        >
          {letter}
          <span className="absolute inset-x-0 top-1/2 h-px bg-glaze-ink/45" />
        </span>
      ))}
    </span>
  )
}

export function DepartureBoardCard({
  title,
  time,
  departures,
  destinationLength = 9,
  size = 'f',
  className,
  ...props
}: DepartureBoardCardProps) {
  return (
    <Tile size={size} tone="ink" data-slot="departure-board-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-center justify-between gap-3 text-glaze-lemon-300">
        <span className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <AirplaneTakeoffIcon size={28} weight="fill" aria-hidden />
          {title}
        </span>
        <span className="text-3xl font-bold tracking-tight tabular-nums">{time}</span>
      </div>
      <div className="-mx-6 overflow-x-auto px-6">
        <table className="w-full min-w-max border-separate border-spacing-x-0 border-spacing-y-1.5 text-start">
          <thead>
            <tr className="text-xs text-(--tile-soft) [&>th]:pb-1 [&>th]:font-normal">
              <th className="text-start">时间</th>
              <th className="text-start">航班</th>
              <th className="text-start">目的地</th>
              <th className="text-start">登机口</th>
              <th className="text-start">状态</th>
            </tr>
          </thead>
          <tbody>
            {departures.map((row, i) => (
              <tr key={row.flight} className="[&>td]:pe-6 [&>td:last-child]:pe-0">
                <td><Flaps text={row.time} delay={i * 90} /></td>
                <td><Flaps text={row.flight} length={6} delay={i * 90 + 60} color={HUE_PALETTES.lemon[300]} /></td>
                <td><Flaps text={row.destination} length={destinationLength} delay={i * 90 + 120} /></td>
                <td><Flaps text={row.gate} length={3} delay={i * 90 + 240} /></td>
                <td className="text-base font-medium whitespace-nowrap" style={{ color: REMARK_COLORS[row.state ?? 'normal'] }}>
                  {row.remark}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
