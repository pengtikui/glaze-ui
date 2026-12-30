import * as React from 'react'
import { ArrowRightIcon, GavelIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AreaChart } from '@/components/ui/area-chart'
import { Button } from '@/components/ui/button'
import { HoldButton } from '@/components/ui/hold-button'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
} from '@/components/ui/number-field'
import { Progress } from '@/components/ui/progress'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type Decoration = 'crackle' | 'plain' | 'brush' | 'carved'
type View = 'front' | 'foot' | 'glaze'

interface Bid {
  paddle: number
  amount: number
  /** Seconds after the lot opened */
  at: number
}

interface Lot {
  number: number
  name: string
  maker: string
  /** Character carved into the seal under the foot */
  seal: string
  size: string
  estimate: [number, number]
  hue: PastelHue
  decoration: Decoration
  /** Half width at each height, from the rim down; the drawing is 400 × 560 */
  profile: [y: number, half: number][]
  /** Other bidders and the most each of them will pay */
  rivals: { paddle: number; limit: number }[]
  bids: Bid[]
  elapsed: number
  remaining: number
}

const LOTS: Lot[] = [
  {
    number: 18,
    name: '青釉开片梅瓶',
    maker: '宁越',
    seal: '宁',
    size: '高 32.5 厘米',
    estimate: [4000, 6000],
    hue: 'aqua',
    decoration: 'crackle',
    profile: [[56, 40], [74, 34], [92, 38], [118, 92], [176, 138], [236, 136], [320, 104], [420, 72], [486, 68], [512, 76]],
    rivals: [{ paddle: 207, limit: 6800 }, { paddle: 35, limit: 5800 }, { paddle: 142, limit: 7600 }],
    bids: [
      { paddle: 35, amount: 3000, at: 0 },
      { paddle: 142, amount: 3200, at: 74 },
      { paddle: 35, amount: 3400, at: 131 },
      { paddle: 207, amount: 3800, at: 246 },
      { paddle: 142, amount: 4000, at: 318 },
      { paddle: 207, amount: 4200, at: 402 },
      { paddle: 35, amount: 4400, at: 511 },
    ],
    elapsed: 528,
    remaining: 72,
  },
  {
    number: 19,
    name: '月白长颈瓶',
    maker: '白观复',
    seal: '白',
    size: '高 38 厘米',
    estimate: [2600, 3800],
    hue: 'periwinkle',
    decoration: 'plain',
    profile: [[36, 42], [52, 30], [90, 26], [170, 27], [240, 36], [292, 78], [356, 126], [420, 128], [474, 94], [512, 72]],
    rivals: [{ paddle: 88, limit: 3600 }, { paddle: 142, limit: 4400 }],
    bids: [
      { paddle: 88, amount: 1800, at: 0 },
      { paddle: 142, amount: 2000, at: 160 },
      { paddle: 88, amount: 2400, at: 377 },
    ],
    elapsed: 408,
    remaining: 192,
  },
  {
    number: 20,
    name: '铁绘草叶纹罐',
    maker: '关山度',
    seal: '关',
    size: '高 24 厘米',
    estimate: [1800, 2600],
    hue: 'peach',
    decoration: 'brush',
    profile: [[176, 74], [190, 66], [204, 70], [232, 122], [290, 162], [350, 164], [416, 132], [474, 92], [512, 86]],
    rivals: [{ paddle: 35, limit: 3000 }, { paddle: 61, limit: 2600 }],
    bids: [
      { paddle: 61, amount: 1200, at: 0 },
      { paddle: 35, amount: 1400, at: 92 },
      { paddle: 61, amount: 1600, at: 240 },
    ],
    elapsed: 288,
    remaining: 312,
  },
  {
    number: 21,
    name: '剔花莲瓣灯笼瓶',
    maker: '宁越',
    seal: '宁',
    size: '高 29 厘米',
    estimate: [5000, 8000],
    hue: 'lemon',
    decoration: 'carved',
    profile: [[96, 56], [112, 46], [134, 50], [160, 98], [214, 134], [300, 142], [390, 134], [446, 104], [474, 72], [512, 82]],
    rivals: [{ paddle: 207, limit: 8500 }, { paddle: 88, limit: 7000 }],
    bids: [
      { paddle: 88, amount: 4000, at: 0 },
      { paddle: 207, amount: 4200, at: 103 },
    ],
    elapsed: 168,
    remaining: 432,
  },
]

const MY_PADDLE = 86
/** A bid this close to the end puts the clock back to this many seconds */
const LAST_CALL = 15
const PREMIUM = 0.15
const CENTER = 200

const money = (value: number) => `¥${value.toLocaleString('en-US')}`
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
const stepFor = (price: number) => (price < 5000 ? 200 : price < 10000 ? 500 : 1000)

/** The price after a number of increments; the increment grows with the price */
function raise(price: number, steps: number) {
  let next = price
  for (let index = 0; index < steps; index++) next += stepFor(next)
  return next
}

interface LotState extends Lot {
  /** Highest price to bid up to for you */
  autoLimit: number | null
  /** Seconds until another bidder may answer */
  wait: number
  extended: boolean
}

type Action =
  | { type: 'tick'; rolls: number[] }
  | { type: 'bid'; lot: number; amount: number }
  | { type: 'auto'; lot: number; limit: number | null }
  | { type: 'restart' }

const openLots = (): LotState[] => LOTS.map((lot, index) => ({ ...lot, autoLimit: null, wait: 3 + index * 5, extended: false }))

function place(lot: LotState, paddle: number, amount: number): LotState {
  const late = lot.remaining < LAST_CALL
  return {
    ...lot,
    bids: [...lot.bids, { paddle, amount, at: lot.elapsed }],
    remaining: late ? LAST_CALL : lot.remaining,
    extended: late,
  }
}

function reducer(lots: LotState[], action: Action): LotState[] {
  if (action.type === 'restart') return openLots()
  return lots.map((lot, index) => {
    if (action.type === 'tick') {
      if (lot.remaining === 0) return lot
      const next = { ...lot, elapsed: lot.elapsed + 1, remaining: lot.remaining - 1, wait: Math.max(0, lot.wait - 1) }
      if (next.remaining === 0) return next
      const top = lot.bids.at(-1)!
      const amount = raise(top.amount, 1)
      if (top.paddle !== MY_PADDLE && lot.autoLimit !== null && amount <= lot.autoLimit && lot.elapsed > top.at) {
        return { ...place(next, MY_PADDLE, amount), wait: 3 + Math.floor(action.rolls[index]! * 4) }
      }
      if (next.wait > 0) return next
      const roll = action.rolls[index]!
      const willing = lot.rivals.filter((rival) => rival.paddle !== top.paddle && rival.limit >= amount)
      const rival = willing[Math.floor(roll * willing.length)]
      // Nobody hurries while there is still plenty of time
      const wait = 3 + Math.floor(roll * (next.remaining > 90 ? 40 : 6))
      return rival ? { ...place(next, rival.paddle, amount), wait } : { ...next, wait }
    }
    if (lot.number !== action.lot || lot.remaining === 0) return lot
    if (action.type === 'auto') return { ...lot, autoLimit: action.limit }
    if (action.amount < raise(lot.bids.at(-1)!.amount, 1)) return lot
    return { ...place(lot, MY_PADDLE, action.amount), wait: 3 }
  })
}

/** Smooth outline through the profile points, down the right side and back up the left */
function outline(profile: Lot['profile']) {
  const right = profile.map(([y, half]) => [CENTER + half, y] as const)
  const left = profile.map(([y, half]) => [CENTER - half, y] as const).reverse()
  const curve = (points: (readonly [number, number])[]) =>
    points
      .slice(0, -1)
      .map((point, index) => {
        const next = points[index + 1]!
        const before = points[index - 1] ?? point
        const after = points[index + 2] ?? next
        return `C${point[0] + (next[0] - before[0]) / 6} ${point[1] + (next[1] - before[1]) / 6} ${next[0] - (after[0] - point[0]) / 6} ${next[1] - (after[1] - point[1]) / 6} ${next[0]} ${next[1]}`
      })
      .join('')
  return `M${right[0]!.join(' ')}${curve(right)}L${left[0]!.join(' ')}${curve(left)}Z`
}

/** Repeatable number from 0 to 1 for the pattern of the glaze */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453
  return value - Math.floor(value)
}

/** Hairline cracks: a grid of points pushed out of place, joined to their neighbors, and bent around the body */
const CRACKS = (() => {
  const cell = 27
  const point = (column: number, row: number) => {
    const flat = (column + (noise(column * 13 + row * 57) - 0.5) * 1.05) * cell - 190
    const bent = Math.sin((Math.max(-190, Math.min(190, flat)) / 190) * (Math.PI / 2)) * 170
    return `${(CENTER + bent).toFixed(1)} ${((row + (noise(column * 71 + row * 31) - 0.5) * 1.05) * cell + 40).toFixed(1)}`
  }
  let path = ''
  for (let row = 0; row < 18; row++) {
    for (let column = 0; column < 15; column++) {
      if (noise(row * 9 + column * 3) > 0.16) path += `M${point(column, row)}L${point(column + 1, row)}`
      if (noise(row * 5 + column * 17) > 0.22) path += `M${point(column, row)}L${point(column, row + 1)}`
    }
  }
  return path
})()

/** The pot from the side. It keeps its glaze colors in dark mode. */
function Pot({ lot, viewBox = '0 0 400 560', className }: { lot: Lot; viewBox?: string; className?: string }) {
  const id = React.useId()
  const hue = HUE_PALETTES[lot.hue]
  const clay = HUE_PALETTES.peach
  const [rimY, rimHalf] = lot.profile[0]!
  const [footY, footHalf] = lot.profile.at(-1)!
  const shape = outline(lot.profile)
  return (
    <svg viewBox={viewBox} aria-hidden className={cn('light block', className)}>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={shape} />
        </clipPath>
        <linearGradient id={`${id}-round`} x1="0" x2="1">
          <stop offset="0" stopColor={hue[700]} />
          <stop offset="0.2" stopColor={hue[500]} />
          <stop offset="0.4" stopColor={hue[300]} />
          <stop offset="0.62" stopColor={hue[300]} />
          <stop offset="0.86" stopColor={hue[500]} />
          <stop offset="1" stopColor={hue[900]} />
        </linearGradient>
        <linearGradient id={`${id}-pool`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hue[100]} stopOpacity="0.55" />
          <stop offset="0.35" stopColor={hue[300]} stopOpacity="0" />
          <stop offset="0.72" stopColor={hue[700]} stopOpacity="0.12" />
          <stop offset="1" stopColor={hue[900]} stopOpacity="0.72" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-100%" y="-50%" width="300%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <g clipPath={`url(#${id}-body)`}>
        <rect width="400" height="560" fill={`url(#${id}-round)`} />
        {lot.decoration === 'crackle' && (
          <>
            <path d={CRACKS} fill="none" stroke={hue[900]} strokeOpacity="0.34" strokeWidth="1.1" strokeLinecap="round" />
            <path d={CRACKS} transform="translate(0.8 1)" fill="none" stroke={hue[50]} strokeOpacity="0.4" strokeWidth="0.7" />
          </>
        )}
        {lot.decoration === 'brush' && (
          <g fill={clay[900]} stroke={clay[900]} strokeLinecap="round">
            <path d="M176 446C182 388 194 330 222 268" fill="none" strokeWidth="5" />
            {[[186, 404, -58], [188, 392, 40], [195, 356, -50], [199, 344, 46], [206, 312, -42], [212, 298, 52], [222, 268, 8]].map(([x, y, turn]) => (
              <path key={`${x}-${y}`} d="M0 0C-13 -20 -11 -46 0 -64C9 -46 11 -20 0 0Z" strokeWidth="0" transform={`translate(${x} ${y}) rotate(${turn})`} />
            ))}
            <path d="M20 236Q200 262 380 236M20 246Q200 272 380 246" fill="none" strokeWidth="3" />
          </g>
        )}
        {lot.decoration === 'carved' && (
          <g fill="none" stroke={hue[900]} strokeOpacity="0.62" strokeWidth="3.5">
            {Array.from({ length: 9 }, (_, index) => {
              const at = (offset: number) => CENTER + Math.sin(((index - 4 + offset) / 9) * Math.PI) * 146
              return (
                <React.Fragment key={index}>
                  <path d={`M${at(-0.5)} 420C${at(-0.5)} 330 ${at(-0.3)} 270 ${at(0)} 224C${at(0.3)} 270 ${at(0.5)} 330 ${at(0.5)} 420`} fill={hue[100]} fillOpacity="0.5" />
                  <path d={`M${at(0)} 264V408`} strokeWidth="2" />
                </React.Fragment>
              )
            })}
            <path d="M40 184Q200 208 360 184M40 196Q200 220 360 196M40 424Q200 450 360 424M40 436Q200 462 360 436" />
          </g>
        )}
        <rect y={rimY} width="400" height={footY - rimY} fill={`url(#${id}-pool)`} />
        <ellipse cx="152" cy={rimY + (footY - rimY) * 0.38} rx="11" ry={(footY - rimY) * 0.17} transform={`rotate(7 152 ${rimY + 150})`} fill="var(--glaze-n0)" opacity="0.72" filter={`url(#${id}-soft)`} />
        {/* The foot is left unglazed */}
        <path d={`M0 ${footY - 14}Q200 ${footY - 2} 400 ${footY - 14}V560H0Z`} fill={clay[700]} />
        <path d={`M0 ${footY - 14}Q200 ${footY - 2} 400 ${footY - 14}`} fill="none" stroke={hue[100]} strokeOpacity="0.55" strokeWidth="2" />
      </g>
      <ellipse cx={CENTER} cy={footY} rx={footHalf - 1} ry={footHalf * 0.09} fill={clay[700]} />
      <ellipse cx={CENTER} cy={rimY} rx={rimHalf} ry={rimHalf * 0.2} fill={hue[100]} stroke={hue[500]} />
      <ellipse cx={CENTER} cy={rimY + 1.5} rx={rimHalf - 6} ry={rimHalf * 0.2 - 3} fill={hue[900]} />
    </svg>
  )
}

/** The pot turned over: clay ring, glazed base and the potter's seal */
function Foot({ lot, className }: { lot: Lot; className?: string }) {
  const hue = HUE_PALETTES[lot.hue]
  const clay = HUE_PALETTES.peach
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={cn('light block', className)}>
      <circle cx="200" cy="200" r="186" fill={hue[700]} />
      <circle cx="194" cy="192" r="172" fill={hue[500]} />
      <circle cx="200" cy="200" r="138" fill={clay[900]} />
      <circle cx="198" cy="197" r="134" fill={clay[500]} />
      {[130, 125, 121, 117].map((radius) => (
        <circle key={radius} cx="198" cy="197" r={radius} fill="none" stroke={clay[700]} strokeOpacity="0.35" strokeWidth="1.5" />
      ))}
      <circle cx="200" cy="200" r="106" fill={hue[700]} />
      <circle cx="203" cy="204" r="102" fill={hue[300]} />
      <rect x="172" y="172" width="60" height="60" rx="6" fill="none" stroke={clay[900]} strokeWidth="4" />
      <text x="202" y="215" textAnchor="middle" fontSize="36" fontWeight="600" fill={clay[900]}>
        {lot.seal}
      </text>
    </svg>
  )
}

const VIEWS: { value: View; label: string }[] = [
  { value: 'front', label: '正面' },
  { value: 'foot', label: '圈足' },
  { value: 'glaze', label: '釉面' },
]

/** Timed pottery sale: one pot with its bidding beside it, the other lots below, then the price so far. */
export function AuctionPage() {
  const reducedMotion = useReducedMotion()
  const [lots, dispatch] = React.useReducer(reducer, undefined, openLots)
  const [current, setCurrent] = React.useState(LOTS[0]!.number)
  const [view, setView] = React.useState<View>('front')
  const [limit, setLimit] = React.useState<number | null>(null)

  React.useEffect(() => {
    const timer = window.setInterval(() => dispatch({ type: 'tick', rolls: LOTS.map(() => Math.random()) }), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const lot = lots.find((item) => item.number === current)!
  const top = lot.bids.at(-1)!
  const leading = top.paddle === MY_PADDLE
  const over = lot.remaining === 0
  const urgent = !over && lot.remaining <= LAST_CALL
  const nextBid = raise(top.amount, 1)
  const premium = Math.round(top.amount * PREMIUM)
  const upcoming = lots.find((item) => item.remaining > 0)
  const joined = lot.bids.some((bid) => bid.paddle === MY_PADDLE)

  const open = (number: number) => {
    setCurrent(number)
    setView('front')
    setLimit(null)
  }
  const bid = (amount: number) => dispatch({ type: 'bid', lot: lot.number, amount })
  const paddleName = (paddle: number) => (paddle === MY_PADDLE ? '你' : `${paddle} 号`)

  const [low, high] = lot.estimate

  // The price holds between bids, up to the current second
  const history = [...lot.bids.map((item) => ({ at: item.at, amount: item.amount })), { at: lot.elapsed, amount: top.amount }]
  const start = lot.bids[0]!.amount

  return (
    <main data-slot="auction" className="glaze-accent-aqua min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-300 flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{lot.name}</h1>
          <p className="m-0 text-sm text-glaze-n600">
            第 {lot.number} 件 · {lot.maker} · {lot.size} · 估价 {money(low)}–{high.toLocaleString('en-US')}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Tile tone="sky" render={<section aria-label="拍品" />} className="min-h-100 items-center gap-4 sm:min-h-120 lg:col-span-6">
            <div className="relative w-full flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${lot.number}-${view}`}
                  role="img"
                  aria-label={`${lot.name}，${VIEWS.find((item) => item.value === view)!.label}`}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 60 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -60 }}
                  transition={{ duration: 0.35 }}
                >
                  {view === 'front' && <Pot lot={lot} className="h-full max-w-full" />}
                  {view === 'foot' && <Foot lot={lot} className="h-4/5 max-w-full" />}
                  {view === 'glaze' && (
                    <span className="flex aspect-square h-4/5 max-w-full overflow-hidden rounded-full">
                      <Pot lot={lot} viewBox="112 230 170 170" className="size-full" />
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <SegmentedControl aria-label="换个角度" options={VIEWS} value={view} onValueChange={setView} className="bg-glaze-n0/60" />
          </Tile>

          <Tile render={<section aria-label="出价" />} className="min-h-0 min-w-0 gap-6 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <StatusPill role="status" status={leading ? 'normal' : 'disabled'}>
                  {over ? (leading ? '你拍到了' : `${top.paddle} 号拍得`) : leading ? '你领先' : `${top.paddle} 号领先`}
                </StatusPill>
                <span
                  role="timer"
                  aria-label="剩余时间"
                  className={cn('font-glaze-display text-3xl font-bold tracking-tight', urgent && 'text-glaze-coral-700')}
                >
                  {over ? '落槌' : clock(lot.remaining)}
                </span>
              </div>
              <Progress
                aria-label="剩余时间"
                getAriaValueText={() => clock(lot.remaining)}
                value={lot.remaining}
                max={lot.elapsed + lot.remaining}
                size="sm"
                hue={urgent ? 'coral' : 'accent'}
              />
              <div className="flex flex-col gap-1">
                <RollingNumber value={top.amount} prefix="¥" className="font-glaze-display text-6xl font-bold tracking-tight" />
                <span className="min-h-5 text-sm text-glaze-coral-700">{lot.extended && urgent && `有人出价，延时到 ${LAST_CALL} 秒`}</span>
              </div>
            </div>

            {over ? (
              <div className="flex flex-col gap-5">
                {leading ? (
                  <KeyValueList className="text-base">
                    <KeyValueItem>
                      <KeyValueLabel>落槌价</KeyValueLabel>
                      <KeyValueValue>{money(top.amount)}</KeyValueValue>
                    </KeyValueItem>
                    <KeyValueItem>
                      <KeyValueLabel>佣金 15%</KeyValueLabel>
                      <KeyValueValue>{money(premium)}</KeyValueValue>
                    </KeyValueItem>
                    <KeyValueItem>
                      <KeyValueLabel>应付</KeyValueLabel>
                      <KeyValueValue className="text-xl font-semibold">{money(top.amount + premium)}</KeyValueValue>
                    </KeyValueItem>
                  </KeyValueList>
                ) : (
                  joined && (
                    <p className="m-0 text-base text-glaze-n700">
                      你最后出到 {money(lot.bids.findLast((item) => item.paddle === MY_PADDLE)!.amount)}
                    </p>
                  )
                )}
                <Button
                  size="lg"
                  className="h-14 w-full text-lg"
                  onClick={() => {
                    if (upcoming) return open(upcoming.number)
                    dispatch({ type: 'restart' })
                    open(LOTS[0]!.number)
                  }}
                >
                  {upcoming ? `看第 ${upcoming.number} 件` : '重新开拍'}
                  <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Button size="lg" disabled={leading} onClick={() => bid(nextBid)} className="h-14 w-full text-lg">
                  <GavelIcon size={22} weight="fill" />
                  出价 {money(nextBid)}
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button size="lg" variant="secondary" disabled={leading} onClick={() => bid(raise(top.amount, 2))} className="h-12">
                    {money(raise(top.amount, 2))}
                  </Button>
                  {/* A jump this big needs a deliberate press */}
                  <HoldButton size="lg" variant="secondary" disabled={leading} duration={900} onConfirm={() => bid(raise(top.amount, 5))} className="px-3">
                    {(status) => (status === 'confirmed' ? '已出价' : `长按 ${money(raise(top.amount, 5))}`)}
                  </HoldButton>
                </div>

                <form
                  noValidate
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 p-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    dispatch({ type: 'auto', lot: lot.number, limit: lot.autoLimit === null ? (limit ?? raise(top.amount, 5)) : null })
                  }}
                >
                  {lot.autoLimit === null ? (
                    <NumberField
                      value={limit ?? raise(top.amount, 5)}
                      onValueChange={setLimit}
                      min={nextBid}
                      step={stepFor(top.amount)}
                      className="flex-row flex-wrap items-center gap-3"
                    >
                      <NumberFieldLabel className="font-medium">最高跟到</NumberFieldLabel>
                      <NumberFieldGroup surface="white" className="w-40">
                        <NumberFieldDecrement aria-label="减少" />
                        <NumberFieldInput />
                        <NumberFieldIncrement aria-label="增加" />
                      </NumberFieldGroup>
                    </NumberField>
                  ) : (
                    <span className="flex h-10 items-center text-sm font-medium">
                      {lot.autoLimit < nextBid && !leading ? `已超过 ${money(lot.autoLimit)}` : `自动跟到 ${money(lot.autoLimit)}`}
                    </span>
                  )}
                  <Button type="submit" variant={lot.autoLimit === null ? 'soft' : 'secondary'}>
                    {lot.autoLimit === null ? '自动跟价' : '停止跟价'}
                  </Button>
                </form>
              </div>
            )}
          </Tile>

          <nav aria-label="全部拍品" className="lg:col-span-12">
            <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
              {lots.map((item) => {
                const last = item.bids.at(-1)!
                return (
                  <li key={item.number} className="flex min-w-0">
                    <Tile
                      tone={item.number === current ? 'accent' : 'white'}
                      interactive
                      render={<button type="button" aria-current={item.number === current} onClick={() => open(item.number)} />}
                      className="min-h-0 w-full items-start justify-start gap-3 p-4 text-start sm:flex-row sm:items-center sm:gap-4"
                    >
                      <Pot lot={item} className="h-24 shrink-0" />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-xs whitespace-nowrap text-(--tile-soft)">
                          {item.number} · {item.remaining === 0 ? '已落槌' : clock(item.remaining)}
                        </span>
                        <span className="text-xl font-semibold tracking-tight">{money(last.amount)}</span>
                        <span className="text-sm">{paddleName(last.paddle)}</span>
                      </span>
                    </Tile>
                  </li>
                )
              })}
            </ul>
          </nav>

          <Tile render={<section aria-label="价格走势" />} className="min-h-0 min-w-0 gap-6 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="m-0 text-lg font-semibold">价格走势</h2>
              <span className="text-xs text-glaze-n500">起拍 {money(start)}</span>
            </div>
            <AreaChart
              data={history}
              xKey="at"
              series={[{ dataKey: 'amount', label: '出价', hue: 'accent', strokeWidth: 2.5 }]}
              curve="stepAfter"
              showYAxis
              yDomain={[start - 400, Math.max(top.amount, low) + 400]}
              yTickFormatter={(value) => money(Number(value))}
              xTickFormatter={(value) => clock(Number(value))}
              valueFormatter={(value) => money(Number(value))}
              labelFormatter={(value) => clock(Number(value))}
              xAxisProps={{ type: 'number', domain: ['dataMin', 'dataMax'], tickCount: 5 }}
              referenceLine={{ y: low, label: '最低估价' }}
              markers={lot.bids.filter((item) => item.paddle === MY_PADDLE).map((item) => ({ x: item.at, y: item.amount, hue: 'coral' }))}
              animate={false}
              className="h-72"
            />
          </Tile>

          <Tile render={<section aria-label="出价记录" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="m-0 text-lg font-semibold">出价记录</h2>
              <span className="text-xs text-glaze-n500">{lot.bids.length} 次</span>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>号牌</TableHead>
                  <TableHead className="text-end">出价</TableHead>
                  <TableHead className="text-end">时间</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lot.bids
                  .slice(-6)
                  .reverse()
                  .map((item) => (
                    <TableRow key={item.amount} data-state={item.paddle === MY_PADDLE ? 'selected' : undefined}>
                      <TableCell className="font-medium">{paddleName(item.paddle)}</TableCell>
                      <TableCell className="text-end font-medium">{money(item.amount)}</TableCell>
                      <TableCell className="text-end text-glaze-n600">{clock(lot.elapsed - item.at)} 前</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Tile>
        </div>
      </div>
    </main>
  )
}
