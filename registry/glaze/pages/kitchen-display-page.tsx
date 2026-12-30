import * as React from 'react'
import { ArrowUUpLeftIcon, BagIcon, CheckIcon, ForkKnifeIcon, MopedIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import ChefHatIcon from 'kubai-icons-react/icons/chef-hat'
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'
import { EmptyState, EmptyStateIcon, EmptyStateTitle } from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { ItemIcon } from '@/components/ui/item-icon'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { Toggle } from '@/components/ui/toggle'
import type { Hue } from '@/lib/tokens'

type Station = 'noodles' | 'wok' | 'cold' | 'drinks'
type Service = 'table' | 'pickup' | 'delivery'

interface TicketLine {
  dish: DishId
  quantity: number
  /** What the cook must do differently */
  changes?: string[]
  done?: boolean
}

interface Ticket {
  id: number
  service: Service
  /** Table number, pickup number, or courier order number */
  code: string
  /** Simulated clock time the order came in, in seconds since midnight */
  placed: number
  note?: string
  lines: TicketLine[]
}

const DISHES = {
  beef: { name: '红烧牛腩面', station: 'noodles' },
  fish: { name: '酸菜鱼面', station: 'noodles' },
  broth: { name: '菌菇汤面', station: 'noodles' },
  kungpao: { name: '宫保鸡丁饭', station: 'wok' },
  greens: { name: '蒜蓉空心菜', station: 'wok' },
  eggs: { name: '番茄炒蛋', station: 'wok' },
  salad: { name: '溏心蛋沙拉', station: 'cold' },
  cucumber: { name: '拍黄瓜', station: 'cold' },
  avocado: { name: '牛油果碗', station: 'cold' },
  latte: { name: '燕麦拿铁', station: 'drinks' },
  tea: { name: '桂花乌龙', station: 'drinks' },
  soda: { name: '杨梅气泡水', station: 'drinks' },
} as const satisfies Record<string, { name: string; station: Station }>

type DishId = keyof typeof DISHES

const STATIONS: { value: 'all' | Station; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'noodles', label: '面档' },
  { value: 'wok', label: '炒锅' },
  { value: 'cold', label: '冷菜' },
  { value: 'drinks', label: '饮品' },
]

const SERVICES: Record<Service, { label: string; icon: React.ReactNode }> = {
  table: { label: '堂食', icon: <ForkKnifeIcon /> },
  pickup: { label: '自取', icon: <BagIcon /> },
  delivery: { label: '外卖', icon: <MopedIcon /> },
}

const CLOCK_START = 12 * 3600 + 24 * 60 + 8
/** Seconds after which an order counts as late */
const LATE = 15 * 60
const NEXT_ORDER_SECONDS = 24
const MAX_OPEN = 11

/** Color of the waiting bar, longest wait first */
const AGES: { from: number; hue: Hue }[] = [
  { from: LATE, hue: 'coral' },
  { from: 10 * 60, hue: 'peach' },
  { from: 5 * 60, hue: 'lemon' },
  { from: 0, hue: 'mint' },
]

const OPEN_TICKETS: Ticket[] = [
  {
    id: 1,
    service: 'table',
    code: '12',
    placed: CLOCK_START - 1052,
    lines: [
      { dish: 'kungpao', quantity: 1, changes: ['不放花生'] },
      { dish: 'beef', quantity: 2, changes: ['一份不要香菜'], done: true },
      { dish: 'greens', quantity: 1 },
      { dish: 'tea', quantity: 1, done: true },
    ],
  },
  {
    id: 2,
    service: 'delivery',
    code: '308',
    placed: CLOCK_START - 846,
    lines: [
      { dish: 'fish', quantity: 1, changes: ['加辣', '汤分开装'] },
      { dish: 'cucumber', quantity: 1, done: true },
    ],
  },
  {
    id: 3,
    service: 'table',
    code: '5',
    placed: CLOCK_START - 655,
    note: '有小孩，汤面先上',
    lines: [
      { dish: 'broth', quantity: 1, changes: ['少盐'] },
      { dish: 'beef', quantity: 1 },
      { dish: 'eggs', quantity: 1 },
      { dish: 'greens', quantity: 1 },
      { dish: 'soda', quantity: 2, changes: ['去冰'] },
    ],
  },
  {
    id: 4,
    service: 'pickup',
    code: 'A41',
    placed: CLOCK_START - 476,
    lines: [
      { dish: 'salad', quantity: 1, changes: ['酱汁分开'] },
      { dish: 'latte', quantity: 1 },
    ],
  },
  {
    id: 5,
    service: 'table',
    code: '8',
    placed: CLOCK_START - 322,
    lines: [
      { dish: 'beef', quantity: 3, changes: ['一份加面', '一份加辣'] },
      { dish: 'cucumber', quantity: 2 },
      { dish: 'tea', quantity: 1 },
    ],
  },
  {
    id: 6,
    service: 'pickup',
    code: 'A42',
    placed: CLOCK_START - 171,
    lines: [{ dish: 'avocado', quantity: 1 }],
  },
  {
    id: 7,
    service: 'delivery',
    code: '311',
    placed: CLOCK_START - 64,
    lines: [
      { dish: 'kungpao', quantity: 2 },
      { dish: 'eggs', quantity: 1, changes: ['不放葱'] },
      { dish: 'soda', quantity: 2 },
    ],
  },
]

/** Orders that keep coming in while the page is open */
const INCOMING: Pick<Ticket, 'service' | 'code' | 'lines' | 'note'>[] = [
  { service: 'table', code: '3', lines: [{ dish: 'fish', quantity: 2 }, { dish: 'greens', quantity: 1 }, { dish: 'tea', quantity: 1 }] },
  { service: 'pickup', code: 'A43', lines: [{ dish: 'beef', quantity: 1, changes: ['双份牛腩'] }, { dish: 'latte', quantity: 1, changes: ['少糖'] }] },
  { service: 'table', code: '15', lines: [{ dish: 'broth', quantity: 1, changes: ['不要香菜'] }, { dish: 'salad', quantity: 1 }] },
  { service: 'delivery', code: '314', lines: [{ dish: 'kungpao', quantity: 1, changes: ['加辣'] }, { dish: 'cucumber', quantity: 1 }] },
  { service: 'table', code: '9', note: '过生日，面最后上', lines: [{ dish: 'eggs', quantity: 2 }, { dish: 'beef', quantity: 2 }, { dish: 'soda', quantity: 4 }] },
]

const SERVED_BEFORE = 86
const pad = (value: number) => String(value).padStart(2, '0')
const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`
const hueOf = (waited: number) => AGES.find((age) => waited >= age.from)?.hue ?? 'mint'

/** Screen in a restaurant kitchen: open orders oldest first, and the same dishes counted across them. */
export function KitchenDisplayPage() {
  const reducedMotion = useReducedMotion()
  const [now, setNow] = React.useState(CLOCK_START)
  const nowRef = React.useRef(now)
  React.useEffect(() => {
    nowRef.current = now
  }, [now])
  const [tickets, setTickets] = React.useState(OPEN_TICKETS)
  const [served, setServed] = React.useState<Ticket[]>([])
  const [arrived, setArrived] = React.useState(0)
  const [station, setStation] = React.useState<'all' | Station>('all')
  const [picked, setPicked] = React.useState<DishId | null>(null)

  React.useEffect(() => {
    const timer = window.setInterval(() => setNow((value) => (value + 1) % 86400), 1000)
    return () => window.clearInterval(timer)
  }, [])

  // The front of house sends another order every so often, until the rail is full
  const full = tickets.length >= MAX_OPEN
  React.useEffect(() => {
    if (full) return
    const timer = window.setTimeout(() => {
      const order = INCOMING[arrived % INCOMING.length]!
      setTickets((prev) => [
        ...prev,
        { ...order, id: OPEN_TICKETS.length + arrived + 1, placed: nowRef.current },
      ])
      setArrived(arrived + 1)
    }, NEXT_ORDER_SECONDS * 1000)
    return () => window.clearTimeout(timer)
  }, [arrived, full])

  const inStation = (line: TicketLine) => station === 'all' || DISHES[line.dish].station === station
  const visible = tickets.filter((ticket) => ticket.lines.some(inStation))

  // How many of each dish are still to be cooked, across every open ticket
  const prep = (Object.keys(DISHES) as DishId[])
    .map((dish) => ({
      dish,
      count: tickets
        .flatMap((ticket) => ticket.lines)
        .filter((line) => line.dish === dish && !line.done && inStation(line))
        .reduce((sum, line) => sum + line.quantity, 0),
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
  const highlighted = prep.some((item) => item.dish === picked) ? picked : null

  const serve = (ticket: Ticket) => {
    setTickets((prev) => prev.filter((item) => item.id !== ticket.id))
    setServed((prev) => [...prev, ticket])
  }

  /** Strikes lines off; a ticket with nothing left goes out by itself */
  const update = (ticket: Ticket, lines: TicketLine[]) => {
    if (lines.every((line) => line.done)) serve(ticket)
    else setTickets((prev) => prev.map((item) => (item.id === ticket.id ? { ...item, lines } : item)))
  }

  const recall = () => {
    const last = served[served.length - 1]
    if (!last) return
    setServed(served.slice(0, -1))
    setTickets((prev) => [...prev, last].sort((a, b) => a.placed - b.placed))
  }

  const late = tickets.filter((ticket) => now - ticket.placed >= LATE).length
  const last = served[served.length - 1]
  const newest = arrived > 0 ? tickets.find((ticket) => ticket.id === OPEN_TICKETS.length + arrived) : undefined
  const ticketName = (ticket: Ticket) =>
    ticket.service === 'table' ? `${ticket.code} 桌` : `${SERVICES[ticket.service].label} ${ticket.code}`

  return (
    <main data-slot="kitchen-display" className="glaze-accent-sky flex min-h-dvh flex-col gap-6 bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">小满食堂 · 后厨</h1>
          <p className="m-0 text-sm text-glaze-n600">
            待出 {tickets.length} 单{late > 0 && ` · 超时 ${late}`} · 今天已出 {SERVED_BEFORE + served.length}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:w-full">
          <SegmentedControl
            aria-label="档口"
            options={STATIONS}
            value={station}
            onValueChange={setStation}
            className="max-sm:w-full max-sm:flex-nowrap [&_[role=tab]]:h-10 [&_[role=tab]]:text-base max-sm:[&_[role=tab]]:px-1 max-sm:[&_[role=tab]]:text-sm"
          />
          <Button
            variant="secondary"
            size="lg"
            disabled={!last}
            onClick={recall}
            aria-label={last ? `撤回 ${ticketName(last)}` : '撤回上一单'}
            className="h-12"
          >
            <ArrowUUpLeftIcon size={20} />
            {last ? `撤回 ${ticketName(last)}` : '撤回'}
          </Button>
          <time className="font-glaze-display text-4xl font-bold tracking-tight max-sm:ms-auto">
            {pad(Math.floor(now / 3600))}:{pad(Math.floor((now % 3600) / 60))}
          </time>
        </div>
      </header>

      <p role="status" className="sr-only">{newest ? `新订单 ${ticketName(newest)}` : ''}</p>

      <div className={cn('grid grid-cols-1 items-start gap-4', prep.length > 0 && 'lg:grid-cols-[18rem_minmax(0,1fr)]')}>
        {prep.length > 0 && (
          <Tile tone="accent" render={<section aria-label="合并备料" />} className="min-h-0 min-w-0 justify-start gap-4 lg:sticky lg:top-8">
            <h2 className="m-0 text-lg font-semibold">合并备料</h2>
            <ul className="-m-1 flex list-none gap-2 p-1 max-lg:overflow-x-auto lg:flex-col">
              {prep.map((item) => (
                <li key={item.dish} className="shrink-0">
                  <Toggle
                    pressed={item.dish === highlighted}
                    onPressedChange={(pressed) => setPicked(pressed ? item.dish : null)}
                    className="h-12 w-full justify-start gap-3 rounded-inner bg-glaze-n0 px-4 text-lg text-glaze-n900 hover:bg-glaze-n25"
                  >
                    <span className="min-w-5 text-2xl font-semibold tracking-tight">{item.count}</span>
                    {DISHES[item.dish].name}
                  </Toggle>
                </li>
              ))}
            </ul>
          </Tile>
        )}

        <section aria-label="订单" className="min-w-0">
          {visible.length === 0 && (
            <Tile className="min-h-0">
              <EmptyState size="lg">
                <EmptyStateIcon><ChefHatIcon /></EmptyStateIcon>
                <EmptyStateTitle>都出完了</EmptyStateTitle>
              </EmptyState>
            </Tile>
          )}
          {/* Columns, so short orders leave no holes: oldest at the top left, reading down */}
          <div className="-mb-4 columns-[18rem] gap-4">
            <AnimatePresence initial={false}>
              {visible.map((ticket) => {
                const waited = Math.max(0, now - ticket.placed)
                const isLate = waited >= LATE
                const own = ticket.lines.filter(inStation)
                const others = ticket.lines.length - own.length
                const ownDone = own.every((line) => line.done)
                return (
                  <motion.div
                    key={ticket.id}
                    layout={reducedMotion ? false : 'position'}
                    className="break-inside-avoid pb-4"
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Tile tone={isLate ? 'coral' : 'white'} render={<article aria-label={ticketName(ticket)} />} className="min-h-0 justify-start gap-4">
                      <div className="flex items-center gap-3">
                        <ItemIcon hue={isLate ? 'coral' : 'neutral'} className="size-12">{SERVICES[ticket.service].icon}</ItemIcon>
                        <h2 className="m-0 flex min-w-0 flex-col text-sm font-medium">
                          {SERVICES[ticket.service].label}
                          <span className="font-glaze-display text-4xl leading-9 font-bold tracking-tight">{ticket.code}</span>
                        </h2>
                        <span className="ms-auto flex flex-col items-end gap-1">
                          {isLate && <HueTag tone="solid" hue="coral">超时 {minutes(waited - LATE)}</HueTag>}
                          <span role="timer" aria-label="已等待" className="text-2xl font-semibold tracking-tight">{minutes(waited)}</span>
                        </span>
                      </div>
                      <Progress
                        aria-label="等待时间"
                        value={Math.min(waited, LATE)}
                        max={LATE}
                        getAriaValueText={() => minutes(waited)}
                        size="sm"
                        hue={hueOf(waited)}
                      />

                      {ticket.note && (
                        <Alert role="note" status="warning" variant="tinted" className="py-3">
                          <AlertIcon />
                          <AlertContent>
                            <AlertTitle className="text-base">{ticket.note}</AlertTitle>
                          </AlertContent>
                        </Alert>
                      )}

                      <ul className="m-0 flex list-none flex-col gap-2 p-0">
                        {own.map((line) => (
                          <li key={line.dish}>
                            <label
                              className={cn(
                                'flex min-h-14 cursor-pointer items-start gap-3 rounded-inner px-4 py-3 text-glaze-n900 transition-colors',
                                line.dish === highlighted && !line.done ? 'bg-glaze-accent-100' : isLate ? 'bg-glaze-n0' : 'bg-glaze-n25 hover:bg-glaze-n50',
                              )}
                            >
                              <Checkbox
                                checked={!!line.done}
                                onCheckedChange={(done) =>
                                  update(ticket, ticket.lines.map((item) => (item === line ? { ...line, done } : item)))
                                }
                                className="mt-0.5 size-7"
                              >
                                <CheckboxIndicator><CheckIcon size={18} weight="bold" /></CheckboxIndicator>
                              </Checkbox>
                              <span className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                                <span className={cn('text-xl leading-8 font-semibold', line.done && 'font-medium text-glaze-n600 line-through')}>
                                  {DISHES[line.dish].name}
                                </span>
                                {line.changes && (
                                  <span className="flex flex-wrap gap-1.5">
                                    {line.changes.map((change) => (
                                      <HueTag key={change} hue="peach" tone={line.done ? 'neutral' : 'soft'} className="text-base font-semibold">{change}</HueTag>
                                    ))}
                                  </span>
                                )}
                              </span>
                              <span className={cn('text-2xl font-semibold tracking-tight', line.done && 'text-glaze-n600')}>×{line.quantity}</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                      {others > 0 && <p className="m-0 text-sm">其他档口 {others} 道</p>}

                      <Button
                        size="lg"
                        disabled={ownDone}
                        onClick={() => update(ticket, ticket.lines.map((line) => (inStation(line) ? { ...line, done: true } : line)))}
                        className="h-14 w-full text-lg"
                      >
                        {others === 0 ? '出餐' : ownDone ? '等其他档口' : '本档做好'}
                      </Button>
                    </Tile>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </main>
  )
}
