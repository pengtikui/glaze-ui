import { TrophyIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface TournamentBracketCardProps extends CardTileProps<'f'> {
  /** Name of the tournament */
  title: string
  /** Rounds from first to final; each has half as many matches as the one before */
  rounds: BracketRound[]
}

export interface BracketRound {
  name: string
  matches: BracketMatch[]
}

export interface BracketMatch {
  /** Leave a side out until it is known */
  home?: BracketSide
  away?: BracketSide
  /** Start time of a match still to come */
  time?: string
}

export interface BracketSide {
  name: string
  hue: Hue
  score?: number
}

function Side({ side, won, lost }: { side?: BracketSide; won: boolean; lost: boolean }) {
  const palette = side && HUE_PALETTES[side.hue]
  return (
    <span
      className="flex h-9 items-center gap-2 px-3 text-sm"
      style={won && palette ? { backgroundColor: palette[300], color: palette[900] } : undefined}
    >
      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: palette?.[500] ?? 'var(--tile-track)' }} />
      <span className={cn('min-w-0 flex-1 truncate', won && 'font-semibold', (lost || !side) && 'opacity-85')}>{side?.name ?? '待定'}</span>
      <span className={cn('tabular-nums', won ? 'font-semibold' : 'opacity-85')}>{side?.score}</span>
    </span>
  )
}

export function TournamentBracketCard({
  title,
  rounds,
  size = 'f',
  tone = 'periwinkle',
  className,
  ...props
}: TournamentBracketCardProps) {
  const theme = TILE_THEMES[tone]
  const final = rounds.at(-1)?.matches[0]
  const decided = final?.home?.score != null && final.away?.score != null
  const champion = decided ? (final.home!.score! > final.away!.score! ? final.home : final.away) : undefined

  return (
    <Tile size={size} tone={tone} data-slot="tournament-bracket-card" className={cn('gap-5', className)} {...props}>
      <span className="font-glaze-display text-2xl font-semibold tracking-tight">{title}</span>
      <div className="-mx-6 overflow-x-auto px-6">
        <div className="flex min-w-3xl items-stretch">
          {rounds.map((round, column) => (
            <div key={round.name} className="flex min-w-0 flex-1 flex-col">
              <span className="pb-2 text-sm text-(--tile-soft)">{round.name}</span>
              <div className="flex flex-1 flex-col">
                {round.matches.map((match, i) => {
                  const played = match.home?.score != null && match.away?.score != null
                  const homeWon = played && match.home!.score! > match.away!.score!
                  const last = column === rounds.length - 1
                  return (
                    <div key={i} className="relative flex flex-1 items-center py-2 pe-8">
                      {/* Lines to the next round: out to the middle of the gap, then half a match up or down */}
                      {!last && (
                        <svg aria-hidden viewBox="0 0 32 100" preserveAspectRatio="none" className="absolute inset-y-0 end-0 h-full w-8 rtl:-scale-x-100" fill="none" stroke={theme.accent} strokeWidth="2">
                          <path
                            d={round.matches.length === 1 ? 'M0 50H32' : i % 2 === 0 ? 'M0 50H16V100' : 'M0 50H16V0'}
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      )}
                      {column > 0 && <span aria-hidden className="absolute top-1/2 -start-4 h-0.5 w-4 -translate-y-1/2 bg-(--tile-accent)" />}
                      <div className="relative w-full overflow-hidden rounded-inner bg-glaze-n0 text-glaze-n900">
                        <Side side={match.home} won={homeWon} lost={played && !homeWon} />
                        <Side side={match.away} won={played && !homeWon} lost={homeWon} />
                        {match.time && !played && (
                          <span className="absolute top-1/2 end-3 -translate-y-1/2 text-xs text-glaze-n500 tabular-nums">{match.time}</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
          <div className="flex w-36 shrink-0 flex-col items-center justify-center gap-2 text-center">
            <TrophyIcon size={72} weight="duotone" color={theme.accent} aria-hidden />
            <span className="text-base font-semibold">{champion?.name ?? '冠军'}</span>
          </div>
        </div>
      </div>
    </Tile>
  )
}
