import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface ScoreboardCardProps extends Omit<CardTileProps<'s' | 'w' | 'f'>, 'tone'> {
  /** Team shown on the left */
  home: ScoreboardTeam
  /** Team shown on the right */
  away: ScoreboardTeam
  /** Shown between the two sides, such as the match clock */
  clock: string
  /** Competition and round */
  competition?: string
  /** Scoring moments, in order */
  events?: ScoreboardEvent[]
}

export interface ScoreboardTeam {
  name: string
  score: number
  hue: Hue
}

export interface ScoreboardEvent {
  side: 'home' | 'away'
  time: string
  player: string
}

/** Two teams, one color each. */
export function ScoreboardCard({
  home,
  away,
  clock,
  competition,
  events = [],
  size = 'w',
  className,
  ...props
}: ScoreboardCardProps) {
  return (
    <Tile size={size} data-slot="scoreboard-card" className={cn('flex-row justify-start p-0', className)} {...props}>
      {(['home', 'away'] as const).map((side) => {
        const team = side === 'home' ? home : away
        const palette = HUE_PALETTES[team.hue]
        return (
          <div
            key={side}
            className={cn('flex min-w-0 flex-1 flex-col justify-between gap-2 p-6', side === 'away' && 'items-end text-end')}
            style={{ backgroundColor: palette[side === 'home' ? 100 : 300], color: palette[900] }}
          >
            <span className="max-w-full truncate text-base font-semibold">{team.name}</span>
            <span className="text-6xl font-bold tracking-tight tabular-nums">{team.score}</span>
            <ul className="m-0 flex min-h-8 list-none flex-col p-0 text-xs">
              {events
                .filter((event) => event.side === side)
                .map((event) => (
                  <li key={event.time} className="truncate">
                    {event.player} {event.time}
                  </li>
                ))}
            </ul>
          </div>
        )
      })}
      <div className="pointer-events-none absolute inset-0 m-auto flex size-fit max-w-2/5 flex-col items-center rounded-overlay bg-glaze-inverse px-4 py-2 text-center text-glaze-on-inverse">
        <span className="text-lg font-semibold tabular-nums">{clock}</span>
        {competition && <span className="text-xs">{competition}</span>}
      </div>
    </Tile>
  )
}
