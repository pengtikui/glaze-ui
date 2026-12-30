import * as React from 'react'
import { SoccerBallIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import TrophyIcon from 'kubai-icons-react/icons/trophy'
import { PollCard } from '@/components/cards/poll-card'
import { ScoreboardCard } from '@/components/cards/scoreboard-card'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Meter } from '@/components/ui/meter'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineTime, TimelineTitle } from '@/components/ui/timeline'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type Side = 'home' | 'away'
type CrestShape = 'shield' | 'round' | 'diamond' | 'pennant'
type CrestPattern = 'half' | 'stripe' | 'band' | 'dot'

interface Team {
  id: string
  name: string
  colors: [PastelHue, PastelHue]
  shape: CrestShape
  pattern: CrestPattern
}

interface MatchEvent {
  minute: number
  side: Side
  type: 'goal' | 'card'
  /** Shirt number */
  shirt: number
}

interface MatchStats {
  /** Share of the ball held by the home team, in percent */
  possession: number
  shots: [number, number]
  corners: [number, number]
  fouls: [number, number]
}

interface Report {
  events: MatchEvent[]
  stats: MatchStats
  penalties?: [number, number]
}

interface Match {
  id: string
  round: number
  slot: number
  date: string
  venue: string
  home?: Team
  away?: Team
  /** Whether each side got here by a result, not by a prediction */
  settled: [boolean, boolean]
  report?: Report
  live: boolean
  winner?: Team
  pick?: Team
}

const team = (id: string, name: string, colors: Team['colors'], shape: CrestShape, pattern: CrestPattern): Team => ({ id, name, colors, shape, pattern })

/** In bracket order: 1 plays 2, 3 plays 4… */
const TEAMS: Team[] = [
  team('smiths', '城南铁匠', ['coral', 'lemon'], 'shield', 'half'),
  team('station', '北站工友', ['sky', 'peach'], 'round', 'band'),
  team('fish', '河滨飞鱼', ['aqua', 'periwinkle'], 'pennant', 'stripe'),
  team('dock', '老码头', ['periwinkle', 'rose'], 'round', 'half'),
  team('plane', '梧桐里', ['mint', 'lemon'], 'diamond', 'dot'),
  team('youth', '青年路', ['rose', 'sky'], 'shield', 'stripe'),
  team('ducks', '东湖野鸭', ['lemon', 'aqua'], 'round', 'dot'),
  team('mill', '棉纺三厂', ['lilac', 'peach'], 'pennant', 'band'),
  team('bridge', '石桥联', ['peach', 'coral'], 'shield', 'band'),
  team('night', '夜班司机', ['periwinkle', 'lemon'], 'diamond', 'half'),
  team('pines', '松林', ['mint', 'peach'], 'pennant', 'half'),
  team('light', '灯塔', ['coral', 'sky'], 'round', 'stripe'),
  team('market', '菜市口', ['rose', 'mint'], 'shield', 'dot'),
  team('clock', '钟楼', ['sky', 'lemon'], 'diamond', 'stripe'),
  team('dawn', '晨跑团', ['peach', 'aqua'], 'round', 'band'),
  team('campus', '大学城', ['lilac', 'mint'], 'shield', 'half'),
]

const goal = (minute: number, side: Side, shirt: number): MatchEvent => ({ minute, side, shirt, type: 'goal' })
const card = (minute: number, side: Side, shirt: number): MatchEvent => ({ minute, side, shirt, type: 'card' })
const stats = (possession: number, shots: [number, number], corners: [number, number], fouls: [number, number]): MatchStats => ({ possession, shots, corners, fouls })

const REPORTS: Record<string, Report> = {
  '0-0': { events: [goal(12, 'home', 9), card(34, 'away', 5), goal(51, 'home', 7), goal(78, 'away', 10)], stats: stats(54, [13, 8], [6, 3], [9, 12]) },
  '0-1': { events: [goal(8, 'home', 11), goal(40, 'away', 9), goal(66, 'home', 10), card(71, 'away', 4), goal(84, 'home', 11)], stats: stats(58, [16, 9], [7, 4], [7, 11]) },
  '0-2': { events: [goal(29, 'away', 8), goal(63, 'home', 6), card(80, 'home', 3)], stats: stats(49, [10, 11], [5, 5], [13, 10]), penalties: [4, 2] },
  '0-3': { events: [goal(17, 'away', 9), goal(55, 'away', 9)], stats: stats(46, [7, 12], [2, 6], [10, 8]) },
  '0-4': { events: [card(22, 'home', 2), goal(37, 'away', 7), goal(48, 'home', 9), goal(90, 'away', 14)], stats: stats(51, [11, 12], [4, 5], [14, 9]) },
  '0-5': { events: [goal(5, 'home', 10), goal(33, 'home', 8), goal(59, 'away', 9), goal(74, 'home', 10)], stats: stats(60, [18, 7], [8, 2], [6, 9]) },
  '0-6': { events: [goal(44, 'away', 11), card(68, 'home', 6)], stats: stats(52, [9, 10], [6, 4], [12, 11]) },
  '0-7': { events: [goal(20, 'home', 7), goal(39, 'away', 9), goal(61, 'away', 10), goal(82, 'away', 9)], stats: stats(44, [8, 15], [3, 7], [11, 7]) },
  '1-0': { events: [goal(23, 'away', 11), card(41, 'home', 5), goal(58, 'home', 9), goal(88, 'away', 10)], stats: stats(47, [10, 14], [4, 6], [13, 8]) },
  '1-1': { events: [goal(15, 'home', 9), goal(49, 'home', 6), card(60, 'away', 8), goal(72, 'away', 9)], stats: stats(50, [12, 11], [5, 5], [9, 13]) },
  '1-2': { events: [goal(19, 'away', 8), card(35, 'home', 4), goal(47, 'home', 7)], stats: stats(48, [8, 9], [3, 4], [8, 7]) },
}

const LIVE = '1-2'
const LIVE_START = 63
const ROUNDS = ['16 强', '8 强', '半决赛', '决赛']
const FIXTURES: { date: string; venue: string }[][] = [
  Array.from({ length: 8 }, (_, slot) => ({ date: slot < 4 ? '12 月 19 日' : '12 月 20 日', venue: slot % 2 ? '河滨公园 2 号场' : '河滨公园 1 号场' })),
  [
    { date: '12 月 26 日', venue: '河滨公园 1 号场' },
    { date: '12 月 26 日', venue: '河滨公园 2 号场' },
    { date: '12 月 27 日', venue: '河滨公园 1 号场' },
    { date: '12 月 27 日 16:00', venue: '河滨公园 2 号场' },
  ],
  [
    { date: '1 月 3 日 14:00', venue: '工人体育场' },
    { date: '1 月 3 日 16:30', venue: '工人体育场' },
  ],
  [{ date: '1 月 10 日 15:00', venue: '工人体育场' }],
]

const scoreOf = (events: MatchEvent[]): [number, number] => [
  events.filter((event) => event.type === 'goal' && event.side === 'home').length,
  events.filter((event) => event.type === 'goal' && event.side === 'away').length,
]

/** Plays every match in order, so results and predictions both move on into the next round */
function buildBracket(live: LiveState, picks: Record<string, string>) {
  const rounds: Match[][] = []
  for (let round = 0; round < ROUNDS.length; round++) {
    rounds.push(
      FIXTURES[round]!.map((fixture, slot): Match => {
        const id = `${round}-${slot}`
        const from = round === 0 ? [] : [rounds[round - 1]![slot * 2]!, rounds[round - 1]![slot * 2 + 1]!]
        const [home, away] = round === 0 ? [TEAMS[slot * 2], TEAMS[slot * 2 + 1]] : from.map((match) => match.winner ?? match.pick)
        const report = id === LIVE ? live.report : REPORTS[id]
        const playing = id === LIVE && live.minute < 90
        let winner: Team | undefined
        if (report && !playing) {
          const [homeGoals, awayGoals] = report.penalties ?? scoreOf(report.events)
          winner = homeGoals > awayGoals ? home : away
        }
        return {
          id,
          round,
          slot,
          ...fixture,
          home,
          away,
          settled: round === 0 ? [true, true] : [Boolean(from[0]!.winner), Boolean(from[1]!.winner)],
          report,
          live: playing,
          winner,
          pick: winner ? undefined : [home, away].find((item) => item && item.id === picks[id]),
        }
      }),
    )
  }
  return rounds
}

interface LiveState {
  minute: number
  report: Report
}

/** One more minute of the running match; `roll` decides what happens in it */
function playMinute(state: LiveState, roll: number): LiveState {
  if (state.minute >= 90) return state
  const minute = state.minute + 1
  const { events, stats: before } = state.report
  const next: MatchStats = { ...before, shots: [...before.shots], corners: [...before.corners], fouls: [...before.fouls] }
  const added: MatchEvent[] = []
  const side: Side = roll * 100 - Math.floor(roll * 100) < 0.5 ? 'home' : 'away'
  const index = side === 'home' ? 0 : 1
  if (roll < 0.06) {
    added.push(goal(minute, side, [9, 10, 7][minute % 3]!))
    next.shots[index] += 1
  } else if (roll < 0.09) {
    added.push(card(minute, side, [5, 3, 6][minute % 3]!))
    next.fouls[index] += 1
  } else if (roll < 0.26) next.shots[index] += 1
  else if (roll < 0.34) next.corners[index] += 1
  else if (roll < 0.46) next.fouls[index] += 1
  else if (roll > 0.8) next.possession = Math.max(35, Math.min(65, next.possession + (index ? -1 : 1)))
  const report: Report = { events: [...events, ...added], stats: next }
  const [home, away] = scoreOf(report.events)
  if (minute === 90 && home === away) report.penalties = roll < 0.5 ? [4, 3] : [2, 4]
  return { minute, report }
}

const CREST_SHAPES: Record<CrestShape, string> = {
  shield: 'M4 4H36V20C36 30 28 35 20 38C12 35 4 30 4 20Z',
  round: 'M20 3A17 17 0 1 1 20 37A17 17 0 1 1 20 3Z',
  diamond: 'M20 1L38 20L20 39L2 20Z',
  pennant: 'M4 4H36V36L20 28L4 36Z',
}

function Crest({ team, className }: { team: Team; className?: string }) {
  const id = React.useId()
  const [main, second] = team.colors.map((hue) => HUE_PALETTES[hue])
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn('block shrink-0', className)}>
      <clipPath id={id}>
        <path d={CREST_SHAPES[team.shape]} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="40" height="40" fill={main![500]} />
        {team.pattern === 'half' && <rect x="20" width="20" height="40" fill={second![300]} />}
        {team.pattern === 'stripe' && <path d="M8 0H15V40H8ZM25 0H32V40H25Z" fill={second![300]} />}
        {team.pattern === 'band' && <path d="M-4 26L30 -8L44 6L10 40Z" fill={second![300]} />}
        {team.pattern === 'dot' && <circle cx="20" cy="19" r="8.5" fill={second![300]} />}
      </g>
    </svg>
  )
}

/** How many people voted for each team so far */
const votesFor = (item: Team) => 86 + TEAMS.indexOf(item) * 23 % 140

/** Stands in for a team that is not known yet */
function EmptyCrest({ className }: { className?: string }) {
  return <span aria-hidden className={cn('shrink-0 rounded-full border-2 border-dashed border-current opacity-40', className)} />
}

interface MatchNodeProps {
  match: Match
  minute: number
  selected: boolean
  traced: string | null
  predicting: boolean
  onTrace: (team: string | null) => void
  onPress: (match: Match, team?: Team) => void
}

function MatchNode({ match, minute, selected, traced, predicting, onTrace, onPress }: MatchNodeProps) {
  const score = match.report && scoreOf(match.report.events)
  const canPick = predicting && !match.winner && Boolean(match.home && match.away)
  const final = match.round === 3
  return (
    <div className="flex flex-col gap-1">
      <span className="flex h-4 items-center gap-1.5 px-1 text-xs text-glaze-n500">
        {match.live ? (
          <span className="flex items-center gap-1.5 font-medium text-glaze-coral-700">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-glaze-coral-500 motion-reduce:animate-none" />
            {minute} 分钟
          </span>
        ) : match.report?.penalties ? (
          `点球 ${match.report.penalties.join('–')}`
        ) : (
          !match.report && match.date
        )}
      </span>
      <div
        className={cn(
          'flex flex-col overflow-hidden rounded-inner',
          final ? 'bg-glaze-lemon-100 text-glaze-lemon-900' : 'bg-glaze-n25',
          selected && 'ring-2 ring-glaze-accent-500',
        )}
      >
        {([match.home, match.away] as const).map((item, index) => {
          const won = item && match.winner?.id === item.id
          const picked = item && match.pick?.id === item.id
          const lit = item && traced === item.id
          return (
            <button
              key={index}
              type="button"
              aria-pressed={canPick ? Boolean(picked) : undefined}
              onClick={() => onPress(match, item)}
              onPointerEnter={() => onTrace(item?.id ?? null)}
              onPointerLeave={() => onTrace(null)}
              onFocus={() => onTrace(item?.id ?? null)}
              onBlur={() => onTrace(null)}
              className={cn(
                'flex w-full cursor-pointer items-center gap-2 px-3 text-start text-sm outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                final ? 'h-12' : 'h-11 md:h-8',
                lit ? 'bg-glaze-accent-300 text-glaze-accent-900' : won || picked ? 'text-glaze-n900' : !final && 'text-glaze-n700',
                (won || picked || final) && 'font-semibold',
              )}
            >
              {item ? <Crest team={item} className={final ? 'size-7' : 'size-5'} /> : <EmptyCrest className={final ? 'size-7' : 'size-5'} />}
              <span className={cn('min-w-0 flex-1 truncate', item && !match.settled[index] && !picked && 'italic')}>{item?.name ?? '待定'}</span>
              {score && <span>{score[index]}</span>}
              {canPick && (
                <span aria-hidden className={cn('size-4 shrink-0 rounded-full border-2', picked ? 'border-5 border-current' : 'border-current opacity-50')} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const HEIGHT = 816
/** Left edge and width of each round, in percent of the bracket */
const COLUMNS = [0, 1, 2, 3].map((round) => ({ left: round * 25.75, width: 22.75 }))
const centerOf = (round: number, slot: number) => ((slot + 0.5) * HEIGHT) / 2 ** (3 - round)

/** Lines from each match to the next one; the traced team's way through is drawn on top */
function Connectors({ rounds, traced }: { rounds: Match[][]; traced: string | null }) {
  const lines = rounds.slice(0, -1).flatMap((matches) =>
    matches.map((match) => {
      const from = COLUMNS[match.round]!.left + COLUMNS[match.round]!.width
      const to = COLUMNS[match.round + 1]!.left
      const middle = (from + to) / 2
      const through = match.winner ?? match.pick
      return {
        id: match.id,
        path: `M${from} ${centerOf(match.round, match.slot) + 9}H${middle}V${centerOf(match.round + 1, Math.floor(match.slot / 2)) + 9}H${to}`,
        lit: Boolean(traced) && through?.id === traced,
        guessed: !match.winner && Boolean(match.pick),
      }
    }),
  )
  return (
    <svg viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full rtl:-scale-x-100">
      {[...lines].sort((a, b) => Number(a.lit) - Number(b.lit)).map((line) => (
        <path
          key={line.id}
          d={line.path}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeWidth={line.lit ? 3 : 2}
          strokeLinejoin="round"
          strokeDasharray={line.guessed ? '6 5' : undefined}
          className={line.lit ? 'stroke-glaze-accent-500' : 'stroke-glaze-n150'}
        />
      ))}
    </svg>
  )
}

interface MatchTilesProps {
  match: Match
  minute: number
  /** Earlier matches of this cup, to show how each side got here */
  history: Match[]
  onPick: (match: Match, team: Team) => void
  onOpen: (match: Match) => void
}

/** One match: score, vote, then what happened in it, or how both sides got there */
function MatchTiles({ match, minute, history, onPick, onOpen }: MatchTilesProps) {
  const { home, away, report } = match
  const score = report && scoreOf(report.events)
  const status = match.live ? `${minute} 分钟` : report?.penalties ? `点球 ${report.penalties.join('–')}` : '完场'
  const homeHue = home?.colors[0] ?? 'periwinkle'
  const awayHue = away?.colors.find((hue) => hue !== homeHue) ?? 'peach'

  return (
    <>
      {home && away && report && score ? (
        <ScoreboardCard
          home={{ name: home.name, score: score[0], hue: homeHue }}
          away={{ name: away.name, score: score[1], hue: awayHue }}
          clock={status}
          competition={ROUNDS[match.round]!}
          events={report.events.filter((event) => event.type === 'goal').map((event) => ({ side: event.side, time: `${event.minute}′`, player: `${event.shirt} 号` }))}
          className="col-span-1 shrink-0"
        />
      ) : (
        <Tile tone="accent" className="min-h-0 gap-6">
          <div className="flex items-start justify-between gap-4 text-sm">
            <span className="font-medium">{ROUNDS[match.round]}</span>
            <span className="text-end text-(--tile-soft)">
              {match.date}
              <br />
              {match.venue}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[home, away].map((item, index) => (
              <div key={index} className="flex min-w-0 flex-col items-center gap-3 text-center">
                {item ? <Crest team={item} className="size-14" /> : <EmptyCrest className="size-14" />}
                <h2 className="m-0 max-w-full truncate text-lg font-semibold">{item?.name ?? '待定'}</h2>
              </div>
            ))}
          </div>
        </Tile>
      )}

      {!match.winner && home && away && (
        <PollCard
          tone="lemon"
          question="谁会赢"
          options={[home, away].map((item) => ({ id: item.id, label: item.name, votes: votesFor(item) }))}
          value={match.pick?.id}
          onValueChange={(id) => onPick(match, id === home.id ? home : away)}
          className="min-h-0 shrink-0 gap-4"
        />
      )}

      {report && home && away ? (
        <>
          <Tile render={<section aria-label="数据" />} className="min-h-0 justify-start gap-5">
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <span className="flex min-w-0 items-center gap-2">
                <Crest team={home} className="size-6" />
                <span className="truncate">{home.name}</span>
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate">{away.name}</span>
                <Crest team={away} className="size-6" />
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {(
                [
                  ['控球率', [report.stats.possession, 100 - report.stats.possession], '%'],
                  ['射门', report.stats.shots, ''],
                  ['角球', report.stats.corners, ''],
                  ['犯规', report.stats.fouls, ''],
                ] as const
              ).map(([label, values, unit]) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold">{`${values[0]}${unit}`}</span>
                    <span className="text-glaze-n700">{label}</span>
                    <span className="font-semibold">{`${values[1]}${unit}`}</span>
                  </div>
                  {/* Two bars growing outward from the middle, one per team */}
                  <div className="grid grid-cols-2 gap-1">
                    <Meter value={values[0]} max={Math.max(1, ...values)} hue={homeHue} aria-label={`${home.name} ${label}`} className="-scale-x-100" />
                    <Meter value={values[1]} max={Math.max(1, ...values)} hue={awayHue} aria-label={`${away.name} ${label}`} />
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          <Tile tone="aqua" render={<section aria-label="比赛进程" />} className={cn('min-h-0 justify-start gap-4', match.live && 'xl:flex-1')}>
            <div className="flex flex-col gap-1">
              <div className="flex h-7 items-center justify-between gap-3">
                <h2 className="m-0 text-lg font-semibold">比赛进程</h2>
                {match.live && <StatusPill status="error">进行中</StatusPill>}
              </div>
              <p className="m-0 text-sm text-(--tile-soft)">{`${match.date} · ${match.venue}`}</p>
            </div>
            <Timeline>
              {report.events.toReversed().map((event) => {
                const side = event.side === 'home' ? home : away
                return (
                  <TimelineItem key={`${event.minute}-${event.side}-${event.type}`}>
                    <TimelineConnector />
                    <TimelineDot className="bg-glaze-n0 text-glaze-n900">
                      {event.type === 'goal' ? <SoccerBallIcon size={16} weight="fill" aria-hidden /> : <span aria-hidden className="h-3.5 w-2.5 rounded-xs bg-glaze-lemon-500" />}
                    </TimelineDot>
                    <TimelineContent className="flex-row items-center gap-2 pt-0.5">
                      <TimelineTitle>
                        {event.shirt} 号{event.type === 'goal' ? '进球' : '黄牌'}
                      </TimelineTitle>
                      <span className="flex min-w-0 flex-1 items-center gap-1.5 text-sm">
                        <Crest team={side} className="size-4" />
                        <span className="truncate">{side.name}</span>
                      </span>
                      <TimelineTime>{event.minute}′</TimelineTime>
                    </TimelineContent>
                  </TimelineItem>
                )
              })}
            </Timeline>
          </Tile>
        </>
      ) : (
        [home, away].map((item) => {
          const played = item ? history.filter((past) => past.winner?.id === item.id) : []
          if (!item || !played.length) return null
          return (
            <Tile key={item.id} render={<section aria-label={item.name} />} className="min-h-0 justify-start gap-3">
              <h2 className="m-0 text-lg font-semibold">{item.name}的晋级路</h2>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {played.map((past) => {
                  const atHome = past.home!.id === item.id
                  const rival = atHome ? past.away! : past.home!
                  const result = scoreOf(past.report!.events)
                  return (
                    <li key={past.id}>
                      <button
                        type="button"
                        onClick={() => onOpen(past)}
                        className="glaze-focus flex h-11 w-full cursor-pointer items-center gap-3 rounded-inner bg-glaze-n25 px-4 text-start text-sm transition-colors hover:bg-glaze-n50"
                      >
                        <span className="text-glaze-n600">{ROUNDS[past.round]}</span>
                        <Crest team={rival} className="size-5" />
                        <span className="min-w-0 flex-1 truncate">{rival.name}</span>
                        <span className="font-semibold" dir="ltr">{(atHome ? result : result.toReversed()).join('–')}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Tile>
          )
        })
      )}
    </>
  )
}

/** Knockout cup: follow a team through the bracket, open a match, or fill in the rest yourself. */
export function MatchCenterPage() {
  const reducedMotion = useReducedMotion()
  const [live, setLive] = React.useState<LiveState>({ minute: LIVE_START, report: REPORTS[LIVE]! })
  const [picks, setPicks] = React.useState<Record<string, string>>({})
  /** Counts how often the predictions were cleared, so an open vote starts over too */
  const [cleared, setCleared] = React.useState(0)
  const [openId, setOpenId] = React.useState(LIVE)
  const [traced, setTraced] = React.useState<string | null>(null)
  const [predicting, setPredicting] = React.useState(false)
  const [round, setRound] = React.useState('1')
  const details = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      const roll = Math.random()
      setLive((state) => playMinute(state, roll))
    }, 2500)
    return () => window.clearInterval(timer)
  }, [])

  const rounds = React.useMemo(() => buildBracket(live, picks), [live, picks])
  const matches = rounds.flat()
  const open = matches.find((match) => match.id === openId)!
  const final = rounds[3]![0]!
  const champion = final.winner ?? final.pick
  const liveMatch = matches.find((match) => match.id === LIVE)!
  const liveScore = scoreOf(live.report.events)

  const pick = (match: Match, item: Team) => setPicks({ ...picks, [match.id]: item.id })

  const press = (match: Match, item?: Team) => {
    setOpenId(match.id)
    if (predicting && item && !match.winner && match.home && match.away) pick(match, item)
    // Below the wide layout the details sit under the bracket
    else if (window.innerWidth < 1280) details.current?.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const node = (match: Match) => (
    <MatchNode
      match={match}
      minute={live.minute}
      selected={match.id === openId}
      traced={traced}
      predicting={predicting}
      onTrace={setTraced}
      onPress={press}
    />
  )

  return (
    <main data-slot="match-center" className="glaze-accent-mint min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <p role="status" className="sr-only">
        {liveMatch.home!.name} {liveScore[0]}–{liveScore[1]} {liveMatch.away!.name}
      </p>
      <div className="mx-auto flex max-w-312 flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">街坊杯</h1>
          <p className="m-0 text-sm text-glaze-n600">16 队 · 1 月 10 日决赛</p>
        </header>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Tile render={<section aria-label="对阵" />} className="min-h-0 min-w-0 justify-start gap-5">
            <div className="flex min-h-10 flex-wrap items-center justify-between gap-3">
              <h2 className="m-0 text-lg font-semibold">对阵</h2>
              <div className="flex items-center gap-4">
                {Object.keys(picks).length > 0 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setPicks({})
                      setCleared(cleared + 1)
                    }}
                  >
                    清空竞猜
                  </Button>
                )}
                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                  竞猜
                  <Switch checked={predicting} onCheckedChange={setPredicting} />
                </label>
              </div>
            </div>

            {/* Phones: one round at a time */}
            <div className="flex flex-col gap-4 md:hidden">
              <SegmentedControl
                aria-label="轮次"
                className="w-full [&_[data-slot=segmented-control-item]]:px-1"
                value={round}
                onValueChange={setRound}
                options={ROUNDS.map((label, index) => ({ value: String(index), label }))}
              />
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {rounds[Number(round)]!.map((match) => (
                  <li key={match.id}>{node(match)}</li>
                ))}
              </ul>
            </div>

            <div className="-mx-6 hidden overflow-x-auto px-6 pb-1 md:block">
              <div className="flex min-w-172 flex-col">
                <div className="relative h-6">
                  {ROUNDS.map((label, index) => (
                    <h3 key={label} className="absolute m-0 px-1 text-sm font-medium text-glaze-n700" style={{ insetInlineStart: `${COLUMNS[index]!.left}%` }}>
                      {label}
                    </h3>
                  ))}
                </div>
                <div className="relative" style={{ height: HEIGHT }}>
                  <Connectors rounds={rounds} traced={traced} />
                  <div
                    className="absolute flex flex-col items-center gap-1 text-center"
                    style={{ insetInlineStart: `${COLUMNS[3]!.left}%`, width: `${COLUMNS[3]!.width}%`, bottom: HEIGHT / 2 + 66 }}
                  >
                    {champion ? (
                      <>
                        <Crest team={champion} className="size-20" />
                        <span className="mt-2 max-w-full truncate text-xl font-semibold tracking-tight">{champion.name}</span>
                        <span className="text-sm text-glaze-n600">{final.winner ? '冠军' : '你猜的冠军'}</span>
                      </>
                    ) : (
                      <FeatureIcon hue="lemon" surface="none" className="size-24">
                        <TrophyIcon />
                      </FeatureIcon>
                    )}
                  </div>
                  {matches.map((match) => (
                    <div
                      key={match.id}
                      className="absolute"
                      style={{
                        insetInlineStart: `${COLUMNS[match.round]!.left}%`,
                        width: `${COLUMNS[match.round]!.width}%`,
                        top: centerOf(match.round, match.slot) + 9,
                        transform: 'translateY(calc(-50% - 10px))',
                      }}
                    >
                      {node(match)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Tile>

          <section ref={details} aria-label="比赛详情" className="grid min-w-0 scroll-mt-4 grid-cols-1 content-start gap-4 md:grid-cols-2 xl:flex xl:flex-col">
            <MatchTiles
              key={`${openId}-${cleared}`}
              match={open}
              minute={live.minute}
              history={matches}
              onPick={pick}
              onOpen={(match) => setOpenId(match.id)}
            />
          </section>
        </div>
      </div>
    </main>
  )
}
