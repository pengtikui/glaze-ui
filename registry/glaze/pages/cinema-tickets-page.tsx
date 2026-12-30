import * as React from 'react'
import { ArrowLeftIcon, WheelchairIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EventTicketCard } from '@/components/cards/event-ticket-card'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { EASE_STANDARD } from '@/lib/motion'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type FilmId = 'tide' | 'snow' | 'tram'
type ZoneId = 'front' | 'standard' | 'golden'

interface Film {
  id: FilmId
  title: string
  credit: string
  minutes: number
  /** Color of the light from the screen */
  hue: PastelHue
  shows: { time: string; hall: HallId }[]
}

const FILMS: Film[] = [
  {
    id: 'tide',
    title: '潮汐邮局',
    credit: '祁若川 导演',
    minutes: 118,
    hue: 'coral',
    shows: [
      { time: '14:20', hall: 'grand' },
      { time: '16:50', hall: 'small' },
      { time: '19:10', hall: 'grand' },
      { time: '21:35', hall: 'small' },
    ],
  },
  {
    id: 'snow',
    title: '七月有雪',
    credit: '温知夏 导演',
    minutes: 96,
    hue: 'rose',
    shows: [
      { time: '13:30', hall: 'small' },
      { time: '15:40', hall: 'small' },
      { time: '18:30', hall: 'small' },
    ],
  },
  {
    id: 'tram',
    title: '末班电车',
    credit: '罗砚 导演',
    minutes: 131,
    hue: 'lemon',
    shows: [
      { time: '15:00', hall: 'grand' },
      { time: '20:15', hall: 'grand' },
      { time: '22:50', hall: 'small' },
    ],
  },
]

const DAYS = [
  { id: '0108', weekday: '周五', date: '1 月 8 日' },
  { id: '0109', weekday: '周六', date: '1 月 9 日' },
  { id: '0110', weekday: '周日', date: '1 月 10 日' },
  { id: '0111', weekday: '周一', date: '1 月 11 日' },
]

type HallId = 'grand' | 'small'

/** Seats on each side of the middle block, row by row from the screen. The middle block always has 8. */
const HALLS: Record<HallId, { name: string; sides: number[]; golden: [number, number] }> = {
  grand: { name: '巨幕厅', sides: [1, 2, 3, 3, 4, 4, 5, 5, 5, 4], golden: [5, 8] },
  small: { name: '3 号厅', sides: [1, 2, 2, 3, 3, 3, 2], golden: [4, 6] },
}

const ZONES: Record<ZoneId, { name: string; price: number; hue: PastelHue }> = {
  front: { name: '前排', price: 39, hue: 'lemon' },
  standard: { name: '标准', price: 49, hue: 'peach' },
  golden: { name: '黄金位', price: 69, hue: 'rose' },
}

const MIDDLE = 8
const MAX_SEATS = 6
/** Seat spacing, aisle width and the radius the rows bend around, in SVG units */
const SEAT = 44
const AISLE = 34
const BEND = 900
const FIRST_ROW = 172

interface Seat {
  id: string
  row: number
  number: number
  block: number
  zone: ZoneId
  wheelchair: boolean
  taken: boolean
  x: number
  y: number
  /** Rotation toward the screen, in degrees */
  turn: number
}

/** Repeatable number from 0 to 1, so a showtime always has the same seats sold */
function noise(text: string) {
  let hash = 2166136261
  for (let index = 0; index < text.length; index++) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619)
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507)
  return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296
}

function buildHall(hallId: HallId, showKey: string, bought: string[]) {
  const hall = HALLS[hallId]
  const rows = hall.sides.length
  const half = Math.max(...hall.sides.map((side) => (MIDDLE / 2 + side) * SEAT + AISLE))
  const width = half * 2 + 100
  const demand = 0.26 + noise(showKey) * 0.3
  const seats = hall.sides.flatMap((side, rowIndex) => {
    const row = rowIndex + 1
    const count = side * 2 + MIDDLE
    const radius = BEND + FIRST_ROW + rowIndex * SEAT
    return Array.from({ length: count }, (_, index): Seat => {
      const number = index + 1
      const block = index < side ? 0 : index < side + MIDDLE ? 1 : 2
      const angle = ((index - (count - 1) / 2) * SEAT + (block - 1) * AISLE) / radius
      const golden = block === 1 && row >= hall.golden[0] && row <= hall.golden[1]
      const wheelchair = row === rows && block !== 1 && (index === side - 1 || index === side + MIDDLE)
      const id = `${row}-${number}`
      // People buy in pairs, and the back half fills up first
      const pair = noise(`${showKey}/${row}/${Math.floor((index + (row % 2)) / 2)}`)
      return {
        id,
        row,
        number,
        block,
        zone: row <= 2 || wheelchair ? 'front' : golden ? 'golden' : 'standard',
        wheelchair,
        taken: bought.includes(id) || (!wheelchair && pair < demand * (golden ? 1.25 : row <= 2 ? 0.3 : 0.9)),
        x: width / 2 + radius * Math.sin(angle),
        y: radius * Math.cos(angle) - BEND,
        turn: (-angle * 180) / Math.PI,
      }
    })
  })
  return { seats, rows, width, height: FIRST_ROW + (rows - 1) * SEAT + 40 }
}

/** The free neighbors closest to the middle of the hall, two thirds of the way back */
function bestTogether(seats: Seat[], rows: number, center: number, size: number) {
  let best: Seat[] | undefined
  let bestScore = Infinity
  for (let start = 0; start + size <= seats.length; start++) {
    const group = seats.slice(start, start + size)
    const [first] = group
    if (group.some((seat) => seat.taken || seat.wheelchair || seat.row !== first!.row || seat.block !== first!.block)) continue
    const middle = group.reduce((sum, seat) => sum + seat.x, 0) / size
    const score = Math.abs(middle - center) / SEAT + Math.abs(first!.row - rows * 0.68) * 1.4
    if (score < bestScore) {
      best = group
      bestScore = score
    }
  }
  return best
}

const seatName = (seat: Pick<Seat, 'row' | 'number'>) => `${seat.row} 排 ${seat.number} 座`

/** Poster picture, drawn from flat shapes. Its colors are pinned to the light values: a printed poster does not change at night. */
function PosterArt({ film }: { film: FilmId }) {
  const color = (hue: PastelHue, step: 100 | 300 | 500 | 700 | 900) => HUE_PALETTES[hue][step]
  return (
    <svg viewBox="0 0 400 640" preserveAspectRatio="xMidYMid slice" aria-hidden className="light block size-full">
      {film === 'tide' && (
        <>
          <rect width="400" height="640" fill={color('coral', 500)} />
          <circle cx="262" cy="322" r="122" fill={color('lemon', 300)} />
          <path d="M0 402Q50 362 100 402T200 402T300 402T400 402V640H0Z" fill={color('rose', 300)} />
          <g transform="translate(150 344) rotate(-13)">
            <rect width="112" height="74" rx="5" fill="var(--glaze-n0)" />
            <path d="M3 4L56 44L109 4" fill="none" stroke={color('coral', 700)} strokeWidth="5" strokeLinejoin="round" />
            <circle cx="92" cy="56" r="8" fill={color('coral', 500)} />
          </g>
          <path d="M-50 452Q0 412 50 452T150 452T250 452T350 452T450 452V640H-50Z" fill={color('coral', 700)} />
          <path d="M0 508Q50 472 100 508T200 508T300 508T400 508V640H0Z" fill={color('coral', 900)} />
        </>
      )}
      {film === 'snow' && (
        <>
          <rect width="400" height="640" fill={color('rose', 300)} />
          <circle cx="200" cy="452" r="150" fill={color('coral', 500)} />
          <path d="M-20 640L118 398L196 522L262 440L420 640Z" fill={color('rose', 900)} />
          <path d="M118 398L82 462L108 450L124 474L150 449Z" fill="var(--glaze-n0)" />
          <path d="M262 440L232 478L256 470L270 488L294 480Z" fill="var(--glaze-n0)" />
          {Array.from({ length: 54 }, (_, index) => (
            <circle
              key={index}
              cx={noise(`x${index}`) * 400}
              cy={236 + noise(`y${index}`) * 400}
              r={3 + noise(`r${index}`) * 8}
              fill="var(--glaze-n0)"
            />
          ))}
        </>
      )}
      {film === 'tram' && (
        <>
          <rect width="400" height="640" fill={color('lemon', 300)} />
          <path d="M186 250L-120 640H60L194 250ZM214 250L520 640H340L206 250Z" fill={color('peach', 500)} />
          <path d="M0 268H400" stroke="var(--glaze-ink)" strokeWidth="4" />
          <path d="M200 224V268" stroke="var(--glaze-ink)" strokeWidth="4" />
          <rect x="104" y="268" width="192" height="236" rx="34" fill="var(--glaze-ink)" />
          <rect x="124" y="312" width="152" height="88" rx="14" fill={color('coral', 300)} />
          <path d="M200 312V400" stroke="var(--glaze-ink)" strokeWidth="6" />
          <rect x="158" y="284" width="84" height="16" rx="8" fill={color('lemon', 500)} />
          <circle cx="142" cy="452" r="17" fill="var(--glaze-n0)" />
          <circle cx="258" cy="452" r="17" fill="var(--glaze-n0)" />
          <path d="M126 504H274L288 528H112Z" fill={color('coral', 500)} />
        </>
      )}
    </svg>
  )
}

interface AuditoriumProps {
  hall: ReturnType<typeof buildHall>
  glow: PastelHue
  selected: string[]
  onToggle: (seat: Seat) => void
}

function Auditorium({ hall, glow, selected, onToggle }: AuditoriumProps) {
  const { seats, width, height, rows } = hall
  const [active, setActive] = React.useState(() => seats.find((seat) => !seat.taken)!.id)
  const refs = React.useRef(new Map<string, SVGGElement>())
  const scroller = React.useRef<HTMLDivElement>(null)
  const middle = width / 2
  const arc = (radius: number, reach: number) => {
    const y = Math.sqrt(radius ** 2 - reach ** 2) - BEND
    return `M${middle - reach} ${y}A${radius} ${radius} 0 0 0 ${middle + reach} ${y}`
  }
  const reach = Math.min(300, middle - 60)

  // On a phone the hall is wider than the screen: start at the middle seats
  React.useEffect(() => {
    const element = scroller.current
    if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
  }, [width])

  const move = (event: React.KeyboardEvent, seat: Seat) => {
    const row = seats.filter((item) => item.row === seat.row)
    const nearest = (target: number) =>
      seats
        .filter((item) => item.row === target)
        .reduce<Seat | undefined>((best, item) => (!best || Math.abs(item.x - seat.x) < Math.abs(best.x - seat.x) ? item : best), undefined)
    const next = {
      ArrowLeft: row[seat.number - 2],
      ArrowRight: row[seat.number],
      ArrowUp: nearest(seat.row - 1),
      ArrowDown: nearest(seat.row + 1),
      Home: row[0],
      End: row.at(-1),
    }[event.key]
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onToggle(seat)
    } else if (next) {
      event.preventDefault()
      setActive(next.id)
      refs.current.get(next.id)?.focus()
    }
  }

  return (
    <div ref={scroller} dir="ltr" className="w-full overflow-x-auto [scrollbar-width:none]">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="group"
        aria-label="座位图"
        className="block h-auto w-full min-w-150 select-none"
      >
        <defs>
          <linearGradient id="cinema-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={HUE_PALETTES[glow][300]} stopOpacity="0.5" />
            <stop offset="1" stopColor={HUE_PALETTES[glow][300]} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${arc(BEND + 74, reach)}L${middle + reach + 130} ${height}H${middle - reach - 130}Z`}
          fill="url(#cinema-beam)"
          aria-hidden
        />
        <path d={arc(BEND + 72, reach)} fill="none" stroke={HUE_PALETTES[glow][300]} strokeWidth="26" strokeOpacity="0.35" strokeLinecap="round" />
        <path d={arc(BEND + 72, reach)} fill="none" stroke={HUE_PALETTES[glow][500]} strokeWidth="9" strokeLinecap="round" />
        <text x={middle} y="112" textAnchor="middle" fontSize="15" fill="var(--glaze-n700)">
          银幕
        </text>
        {Array.from({ length: rows }, (_, index) => {
          const first = seats.find((seat) => seat.row === index + 1)!
          return (
            <text key={index} x={first.x - 40} y={first.y + 5} textAnchor="middle" fontSize="14" fill="var(--glaze-n600)" aria-hidden>
              {index + 1}
            </text>
          )
        })}
        {seats.map((seat) => {
          const on = selected.includes(seat.id)
          const zone = ZONES[seat.zone]
          return (
            <g
              key={seat.id}
              ref={(element) => {
                if (element) refs.current.set(seat.id, element)
                else refs.current.delete(seat.id)
              }}
              role="button"
              tabIndex={seat.id === active ? 0 : -1}
              aria-pressed={on}
              aria-disabled={seat.taken || undefined}
              aria-label={`${seatName(seat)}，${seat.wheelchair ? '轮椅位' : zone.name} ¥${zone.price}${seat.taken ? '，已售' : ''}`}
              transform={`translate(${seat.x} ${seat.y}) rotate(${seat.turn})`}
              onClick={() => {
                setActive(seat.id)
                onToggle(seat)
              }}
              onKeyDown={(event) => move(event, seat)}
              className={cn('group outline-none', !seat.taken && 'cursor-pointer')}
            >
              {/* The whole cell takes the press, so there are no gaps to miss */}
              <rect x={-SEAT / 2} y={-SEAT / 2} width={SEAT} height={SEAT} fill="transparent" />
              <rect
                x="-20.5"
                y="-20.5"
                width="41"
                height="41"
                rx="13"
                fill="none"
                strokeWidth="3"
                className="stroke-transparent group-focus-visible:stroke-glaze-accent-500"
              />
              <g
                className={cn(
                  'transition-transform duration-200 motion-reduce:transition-none',
                  on ? 'scale-115' : !seat.taken && 'group-hover:-translate-y-0.5 group-hover:scale-110',
                )}
              >
                <path
                  d="M-15 -8Q-15 -16 -7 -16H7Q15 -16 15 -8V7Q15 11 11 11H-11Q-15 11 -15 7Z"
                  fill={on ? 'var(--glaze-accent-700)' : seat.taken ? 'var(--glaze-n100)' : HUE_PALETTES[zone.hue][300]}
                />
                {!seat.taken && (
                  <path
                    d="M-12 15H12"
                    strokeWidth="4"
                    strokeLinecap="round"
                    stroke={on ? 'var(--glaze-accent-300)' : HUE_PALETTES[zone.hue][500]}
                  />
                )}
                {seat.wheelchair && !on && <WheelchairIcon x={-10} y={-13} width={20} height={20} color={HUE_PALETTES[zone.hue][900]} />}
                {on && (
                  <text y="3" textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--glaze-on-inverse)">
                    {seat.number}
                  </text>
                )}
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

interface Ticket {
  code: string
  film: Film
  day: (typeof DAYS)[number]
  time: string
  hall: string
  seats: Seat[]
  total: number
}

/** What the desk hands over once it is paid */
function TicketView({ ticket, children }: { ticket: Ticket; children: React.ReactNode }) {
  return (
    <>
      <EventTicketCard
        title={ticket.film.title}
        venue={ticket.hall}
        details={[
          { label: '日期', value: ticket.day.date },
          { label: '开场', value: ticket.time },
          { label: '座位', value: `${ticket.seats.length} 个` },
        ]}
        ticketNo={`取票码 ${ticket.code}`}
        codeValue={`TICKET:${ticket.code}`}
        tone="peach"
        className="row-span-1"
      />
      <Tile render={<section aria-label="订单" />} className="min-h-0 min-w-0 justify-start gap-5 sm:max-lg:col-span-2 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-lg font-semibold">
            {ticket.day.weekday} {ticket.time}
          </h2>
          <StatusPill status="normal">已付款</StatusPill>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>座位</TableHead>
              <TableHead>区域</TableHead>
              <TableHead className="text-end">票价</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ticket.seats.map((seat) => (
              <TableRow key={seat.id}>
                <TableCell className="font-medium">{seatName(seat)}</TableCell>
                <TableCell>{seat.wheelchair ? '轮椅位' : ZONES[seat.zone].name}</TableCell>
                <TableCell className="text-end">¥{ZONES[seat.zone].price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
          <span className="flex flex-col">
            <span className="text-sm text-glaze-n700">实付</span>
            <span className="font-glaze-display text-4xl font-bold tracking-tight">¥{ticket.total}</span>
          </span>
          {children}
        </div>
      </Tile>
    </>
  )
}

/** Ticket desk of a small cinema: showtime, seats and the order side by side, then the ticket once it is paid. */
export function CinemaTicketsPage() {
  const reducedMotion = useReducedMotion()
  const [filmId, setFilmId] = React.useState<FilmId>('tide')
  const [dayId, setDayId] = React.useState(DAYS[1]!.id)
  const [time, setTime] = React.useState('19:10')
  const [selected, setSelected] = React.useState<string[]>([])
  const [notice, setNotice] = React.useState('')
  const [bought, setBought] = React.useState<Record<string, string[]>>({})
  const [ticket, setTicket] = React.useState<Ticket | null>(null)
  const back = React.useRef<HTMLButtonElement>(null)

  const film = FILMS.find((item) => item.id === filmId)!
  const day = DAYS.find((item) => item.id === dayId)!
  const show = film.shows.find((item) => item.time === time)!
  const showKey = `${filmId}/${dayId}/${time}`
  const hall = React.useMemo(() => buildHall(show.hall, showKey, bought[showKey] ?? []), [show.hall, showKey, bought])
  const picked = hall.seats.filter((seat) => selected.includes(seat.id))
  const total = picked.reduce((sum, seat) => sum + ZONES[seat.zone].price, 0)

  React.useEffect(() => {
    if (ticket) back.current?.focus()
  }, [ticket])

  const clear = () => {
    setSelected([])
    setNotice('')
  }

  const pickFilm = (next: FilmId) => {
    setFilmId(next)
    setTime(FILMS.find((item) => item.id === next)!.shows.at(-2)!.time)
    clear()
  }

  const toggle = (seat: Seat) => {
    if (seat.taken) return
    if (selected.includes(seat.id)) {
      setSelected(selected.filter((id) => id !== seat.id))
      setNotice('')
    } else if (selected.length === MAX_SEATS) {
      setNotice(`一次最多 ${MAX_SEATS} 个座位`)
    } else {
      setSelected([...selected, seat.id])
      setNotice('')
    }
  }

  const pickTogether = (size: number) => {
    const group = bestTogether(hall.seats, hall.rows, hall.width / 2, size)
    setSelected(group?.map((seat) => seat.id) ?? [])
    setNotice(group ? '' : `这一场没有 ${size} 个连座`)
  }

  const pay = () => {
    const code = String(Math.floor(noise(`${showKey}/${selected.join()}`) * 900000) + 100000)
    setTicket({
      code: `${code.slice(0, 3)} ${code.slice(3)}`,
      film,
      day,
      time,
      hall: HALLS[show.hall].name,
      seats: picked,
      total,
    })
    setBought({ ...bought, [showKey]: [...(bought[showKey] ?? []), ...selected] })
    clear()
  }

  return (
    <main data-slot="cinema-tickets" className="glaze-accent-coral min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-312 flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{film.title}</h1>
            <p className="m-0 text-sm text-glaze-n600">
              {film.credit} · {film.minutes} 分钟
            </p>
          </div>
          {!ticket && (
            <SegmentedControl
              aria-label="影片"
              value={filmId}
              onValueChange={pickFilm}
              options={FILMS.map((item) => ({ value: item.id, label: item.title }))}
            />
          )}
        </header>

        <motion.div
          key={ticket ? 'ticket' : 'hall'}
          initial={reducedMotion || !ticket ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_STANDARD }}
          className={cn('grid grid-cols-1 gap-4 lg:grid-cols-4', ticket ? 'sm:max-lg:grid-cols-2' : 'lg:grid-rows-[auto_1fr_auto]')}
        >
          <Tile className={cn('h-56 min-h-0 p-0 sm:h-80 lg:h-auto lg:min-h-80', ticket ? 'sm:max-lg:h-auto' : 'lg:row-span-2')}>
            <AnimatePresence initial={false}>
              <motion.div
                key={filmId}
                className="absolute inset-0"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <PosterArt film={filmId} />
              </motion.div>
            </AnimatePresence>
          </Tile>

          {ticket ? (
            <TicketView ticket={ticket}>
              <Button ref={back} variant="secondary" onClick={() => setTicket(null)}>
                <ArrowLeftIcon size={16} className="rtl:-scale-x-100" />
                继续购票
              </Button>
            </TicketView>
          ) : (
            <>
              <Tile
                render={<section aria-label="场次" />}
                className="min-h-0 min-w-0 flex-row flex-wrap items-center gap-x-6 gap-y-3 p-4 sm:px-6 lg:col-span-3"
              >
                <SegmentedControl
                  aria-label="日期"
                  value={dayId}
                  onValueChange={(next) => {
                    setDayId(next)
                    clear()
                  }}
                >
                  {DAYS.map((item) => (
                    <SegmentedControlItem key={item.id} value={item.id} aria-label={`${item.date} ${item.weekday}`} className="max-sm:px-3">
                      {item.weekday}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
                <SegmentedControl
                  aria-label="开场时间"
                  value={time}
                  onValueChange={(next) => {
                    setTime(next)
                    clear()
                  }}
                  options={film.shows.map((item) => ({ value: item.time, label: item.time }))}
                />
              </Tile>

              <Tile render={<section aria-label="选座" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3 lg:row-span-2">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                  <h2 className="m-0 text-lg font-semibold">
                    {HALLS[show.hall].name} · {day.date} {time}
                  </h2>
                  <ul aria-label="票价" className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs text-glaze-n700">
                    {Object.entries(ZONES).map(([id, zone]) => (
                      <li key={id} className="flex items-center gap-1.5">
                        <span aria-hidden className="size-3 rounded-[4px]" style={{ backgroundColor: HUE_PALETTES[zone.hue][300] }} />
                        {zone.name} ¥{zone.price}
                      </li>
                    ))}
                    <li className="flex items-center gap-1.5">
                      <span aria-hidden className="size-3 rounded-[4px] bg-glaze-n100" />
                      已售
                    </li>
                  </ul>
                </div>
                <Auditorium key={showKey} hall={hall} glow={film.hue} selected={selected} onToggle={toggle} />
                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-glaze-n700">几个人</span>
                  <ToggleGroup
                    aria-label="几个人"
                    size="sm"
                    value={[String(selected.length)]}
                    onValueChange={([size]) => (size ? pickTogether(Number(size)) : clear())}
                  >
                    {Array.from({ length: MAX_SEATS }, (_, index) => String(index + 1)).map((size) => (
                      <ToggleGroupItem key={size} value={size} aria-label={`${size} 个连座`}>
                        {size}
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </div>
              </Tile>

              <Tile render={<section aria-label="订单" />} tone="peach" className="min-h-0 justify-start gap-4 lg:col-start-1 lg:row-start-3">
                <h2 className="m-0 text-lg font-semibold">{picked.length ? `${picked.length} 个座位` : '还没选座位'}</h2>
                <ul aria-label="已选座位" className="m-0 flex list-none lg:min-h-28 flex-wrap content-start gap-2 p-0">
                  {picked.map((seat) => (
                    <li key={seat.id}>
                      <Button
                        variant="secondary"
                        size="sm"
                        aria-label={`取消 ${seatName(seat)}`}
                        onClick={() => toggle(seat)}
                        className="bg-glaze-n0 [--glaze-hit-size:36px]"
                      >
                        {seatName(seat)}
                        <XIcon size={12} weight="bold" />
                      </Button>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3">
                  <p role="status" className="m-0 min-h-5 text-sm text-(--tile-soft)">
                    {notice}
                  </p>
                  <RollingNumber value={total} prefix="¥" className="font-glaze-display text-5xl font-bold tracking-tight" />
                  <Button size="lg" disabled={!picked.length} onClick={pay}>
                    付款
                  </Button>
                </div>
              </Tile>
            </>
          )}
        </motion.div>
      </div>
    </main>
  )
}
