import * as React from 'react'
import { CaretDownIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { InlineEdit, InlineEditInput, InlineEditPreview } from '@/components/ui/inline-edit'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { LineChart } from '@/components/ui/line-chart'
import { Meter } from '@/components/ui/meter'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { TREND_HUES, type Status as PillStatus } from '@/lib/tokens'

type Status = 'pending' | 'shipped' | 'done' | 'refunded'
type Metric = 'sales' | 'orders' | 'average' | 'visitors' | 'conversion'
type Section = 'overview' | 'orders' | 'products' | 'customers'
type Range = 7 | 28 | 91

interface Product {
  id: string
  name: string
  price: number
  stock: number
  /** How often it ends up in an order, relative to the others */
  weight: number
}

interface Customer {
  id: number
  name: string
  city: string
  source: string
}

interface Order {
  id: string
  /** Days before the last full day */
  daysAgo: number
  time: string
  customer: Customer
  lines: { product: string; name: string; price: number; quantity: number }[]
  total: number
  status: Status
}

const PRODUCTS: Product[] = [
  { id: 'mug', name: '青釉马克杯', price: 128, stock: 4, weight: 9 },
  { id: 'notebook', name: '线装笔记本', price: 45, stock: 212, weight: 14 },
  { id: 'dripper', name: '粗陶手冲壶', price: 268, stock: 31, weight: 4 },
  { id: 'planner', name: '方格周计划本', price: 58, stock: 96, weight: 11 },
  { id: 'dish', name: '白瓷小碟', price: 36, stock: 140, weight: 9 },
  { id: 'ink', name: '松烟墨水', price: 88, stock: 3, weight: 6 },
  { id: 'tray', name: '黑陶茶盘', price: 189, stock: 18, weight: 4 },
  { id: 'ruler', name: '黄铜直尺', price: 68, stock: 57, weight: 5 },
  { id: 'pencil', name: '原木铅笔 6 支', price: 32, stock: 320, weight: 10 },
  { id: 'tape', name: '和纸胶带', price: 18, stock: 460, weight: 12 },
]

const SURNAMES = ['林', '周', '沈', '顾', '许', '何', '陆', '程', '江', '叶', '苏', '方', '宋', '唐', '姚', '孟', '秦', '白', '俞', '贺', '邵', '薛', '钟', '严']
const GIVEN_NAMES = ['晚', '知夏', '一鸣', '予安', '书言', '小满', '清和', '南星', '嘉树', '若溪', '景行', '思齐', '云舒', '明远', '青禾', '子墨', '佳音', '望舒', '安然', '月白', '知远', '怀瑾', '听雨', '子衿', '亦凡', '初夏', '采薇', '修远', '如意', '半夏', '其华', '长安', '星野', '雨桐', '文心', '乐之', '向晚', '微澜', '朝阳', '念慈']
const CITIES = ['杭州', '上海', '苏州', '成都', '北京', '厦门', '长沙', '广州']
const SOURCES = ['小红书', '搜索', '公众号', '朋友推荐', '市集']
const STATUS_LABELS: Record<Status, string> = { pending: '待发货', shipped: '已发货', done: '已完成', refunded: '已退款' }

const STATUS_PILLS: Record<Status, PillStatus> = { pending: 'warning', shipped: 'info', done: 'normal', refunded: 'disabled' }

const RANGES: Range[] = [7, 28, 91]
/** Two of the longest ranges, so every range has a period before it */
const HISTORY = 182
const LOW_STOCK = 5
const RESTOCK = 50
const PAGE_SIZE = 12
/** The order whose customer asks for the money back */
const REFUND_DAY = 4
/** November 11, the yearly sale */
const SALE_DAY = 3

const LAST_DAY = new Date(2026, 10, 14)
const dayFormat = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' })
const weekdayFormat = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric', weekday: 'short' })
const dayOf = (daysAgo: number) => new Date(2026, 10, LAST_DAY.getDate() - daysAgo)
const count = (value: number) => Math.round(value).toLocaleString('en-US')
const money = (value: number) => `¥${count(value)}`

/** Small seeded generator, so the sample shop is the same on every load. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const { ORDERS, VISITORS } = (() => {
  const random = seeded(29)
  const pick = <T,>(list: readonly T[], skew = 1) => list[Math.floor(random() ** skew * list.length)]!
  const customers: Customer[] = SURNAMES.flatMap((surname) => GIVEN_NAMES.map((given) => `${surname}${given}`))
    .map((name) => ({ name, order: random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ name }, id) => ({ id, name, city: pick(CITIES, 1.5), source: pick(SOURCES, 1.6) }))
  const basket = PRODUCTS.flatMap((product) => Array.from({ length: product.weight }, () => product))
  const orders: Order[] = []
  const visitors: number[] = []
  let serial = 23_410
  let known = 0

  for (let daysAgo = HISTORY - 1; daysAgo >= 0; daysAgo--) {
    const weekend = [0, 6].includes(dayOf(daysAgo).getDay())
    const growth = 9 + (HISTORY - daysAgo) / 40
    const size = Math.round((growth + random() * 5) * (weekend ? 1.35 : 1) * (daysAgo === SALE_DAY ? 2.3 : 1))
    visitors[daysAgo] = Math.round(size * (27 + random() * 9))
    const times = Array.from({ length: size }, () => Math.floor(8 * 60 + random() ** 0.8 * 15.5 * 60)).sort((a, b) => a - b)
    times.forEach((minutes, index) => {
      const lines = [...new Set(Array.from({ length: 1 + Math.floor(random() ** 1.6 * 3) }, () => pick(basket)))].map((product) => ({
        product: product.id,
        name: product.name,
        price: product.price,
        quantity: product.price < 60 ? 1 + Math.floor(random() ** 2 * 3) : 1,
      }))
      orders.push({
        id: `B${serial++}`,
        daysAgo,
        time: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`,
        customer: known < 40 || random() < 0.3 ? customers[known++ % customers.length]! : customers[Math.floor(random() * Math.min(known, customers.length))]!,
        lines,
        total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
        status:
          daysAgo === 0 || (daysAgo === 1 && index > size - 4)
            ? 'pending'
            : daysAgo < 5
              ? 'shipped'
              : random() < 0.02
                ? 'refunded'
                : 'done',
      })
    })
  }
  return { ORDERS: orders.reverse(), VISITORS: visitors }
})()

const REFUND_ORDER = ORDERS.find((order) => order.daysAgo === REFUND_DAY && order.total > 150)!

const METRICS: Record<Metric, { label: string; format: (value: number) => string }> = {
  sales: { label: '销售额', format: money },
  orders: { label: '订单', format: count },
  average: { label: '客单价', format: money },
  visitors: { label: '访客', format: count },
  conversion: { label: '下单率', format: (value) => `${value.toFixed(1)}%` },
}

/** Figures of the days from `from` (oldest) to `to`, refunds left out. */
function summarize(orders: Order[], from: number, to: number): Record<Metric, number> {
  let sales = 0
  let placed = 0
  for (const order of orders) {
    if (order.daysAgo > from || order.daysAgo < to || order.status === 'refunded') continue
    sales += order.total
    placed++
  }
  let visitors = 0
  for (let day = to; day <= from; day++) visitors += VISITORS[day] ?? 0
  return { sales, orders: placed, average: placed ? sales / placed : 0, visitors, conversion: (placed / visitors) * 100 }
}

function rank(entries: Iterable<[string, number]>) {
  const totals = new Map<string, number>()
  for (const [key, value] of entries) totals.set(key, (totals.get(key) ?? 0) + value)
  return [...totals].sort((a, b) => b[1] - a[1])
}

function Difference({ now, before }: { now: number; before: number }) {
  const change = before ? ((now - before) / before) * 100 : 0
  const flat = Math.abs(change) < 0.5
  return (
    <span className="text-sm font-medium" style={{ color: flat ? 'var(--glaze-n600)' : TREND_HUES[change > 0 ? 'up' : 'down'][700] }}>
      {flat ? '持平' : <bdi dir="ltr">{`${change > 0 ? '+' : '−'}${Math.abs(change).toFixed(0)}%`}</bdi>}
    </span>
  )
}

/** Ranked rows, each with a bar for its share of the total. */
function ShareList({ rows, total }: { rows: { name: string; note?: string; value: number }[]; total: number }) {
  return (
    <ol className="m-0 flex list-none flex-col gap-4 p-0">
      {rows.map((row) => {
        const share = total ? (row.value / total) * 100 : 0
        return (
          <li key={row.name} className="flex flex-col gap-2 text-sm">
            <span className="flex items-baseline gap-3">
              <span className="min-w-0 flex-1 truncate font-medium">{row.name}</span>
              {row.note && <span className="text-xs text-glaze-n600 max-[360px]:hidden">{row.note}</span>}
              <span className="w-16 text-end font-medium">{money(row.value)}</span>
              <span className="w-10 text-end text-glaze-n600">{share.toFixed(0)}%</span>
            </span>
            <Meter value={share} hue="accent" aria-label={row.name} />
          </li>
        )
      })}
    </ol>
  )
}

function More({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
  return (
    <div className="flex items-center justify-between gap-6 text-sm text-glaze-n600">
      <span>{`${Math.min(shown, total)} / ${total}`}</span>
      {shown < total && <Button variant="secondary" size="sm" onClick={onMore}>再看一些</Button>}
    </div>
  )
}

function Nothing({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16">
      <p className="m-0 text-base font-semibold">没有找到</p>
      <Button variant="secondary" size="sm" onClick={onClear}>清除搜索</Button>
    </div>
  )
}

/** Back office of a small online shop. Pick a figure and the chart above the lists follows. */
export function StoreDashboardPage() {
  const [section, setSection] = React.useState<Section>('overview')
  const [range, setRange] = React.useState<Range>(7)
  const [metric, setMetric] = React.useState<Metric>('sales')
  const [orders, setOrders] = React.useState(ORDERS)
  const [products, setProducts] = React.useState(PRODUCTS)
  const [query, setQuery] = React.useState('')
  const [status, setStatus] = React.useState<Status | 'all'>('all')
  const [open, setOpen] = React.useState<string | null>(null)
  const [limit, setLimit] = React.useState(PAGE_SIZE)
  const [customerSort, setCustomerSort] = React.useState<'spent' | 'recent'>('spent')
  const [resolved, setResolved] = React.useState<Record<string, { text: string; undo: () => void }>>({})

  const now = React.useMemo(() => summarize(orders, range - 1, 0), [orders, range])
  const before = React.useMemo(() => summarize(orders, range * 2 - 1, range), [orders, range])
  const inRange = React.useMemo(() => orders.filter((order) => order.daysAgo < range), [orders, range])
  const counted = React.useMemo(() => inRange.filter((order) => order.status !== 'refunded'), [inRange])

  const chart = React.useMemo(() => {
    const step = range === 91 ? 7 : 1
    return Array.from({ length: range / step }, (_, index) => {
      const to = range - (index + 1) * step
      const from = to + step - 1
      return {
        tick: dayFormat.format(dayOf(from)),
        day: step === 1 ? weekdayFormat.format(dayOf(to)) : `${dayFormat.format(dayOf(from))} – ${dayFormat.format(dayOf(to))}`,
        current: summarize(orders, from, to)[metric],
        previous: summarize(orders, from + range, to + range)[metric],
      }
    })
  }, [orders, range, metric])

  const sold = React.useMemo(() => {
    const units = new Map(rank(counted.flatMap((order) => order.lines.map((line): [string, number] => [line.product, line.quantity]))))
    const sales = rank(counted.flatMap((order) => order.lines.map((line): [string, number] => [line.product, line.price * line.quantity])))
    return { units, sales }
  }, [counted])
  const sources = rank(counted.map((order) => [order.customer.source, order.total]))

  const customers = React.useMemo(() => {
    const earlier = new Set(orders.filter((order) => order.daysAgo >= range).map((order) => order.customer.id))
    const rows = new Map<number, { customer: Customer; orders: number; spent: number; last: number; returning: boolean }>()
    for (const order of counted) {
      const row = rows.get(order.customer.id)
      if (row) {
        row.orders++
        row.spent += order.total
        row.returning = true
      } else {
        rows.set(order.customer.id, { customer: order.customer, orders: 1, spent: order.total, last: order.daysAgo, returning: earlier.has(order.customer.id) })
      }
    }
    return [...rows.values()]
  }, [orders, counted, range])
  const returning = customers.filter((row) => row.returning).length

  const search = query.trim().toLowerCase()
  const matches = (...values: string[]) => !search || values.some((value) => value.toLowerCase().includes(search))
  const orderHits = inRange.filter((order) => matches(order.id, order.customer.name, ...order.lines.map((line) => line.name)))
  const orderRows = orderHits.filter((order) => status === 'all' || order.status === status)
  const productRows = products.filter((product) => matches(product.name))
  const customerRows = customers
    .filter((row) => matches(row.customer.name, row.customer.city))
    .sort((a, b) => (customerSort === 'spent' ? b.spent - a.spent : a.last - b.last))
  const hits: Record<Section, number | null> = { overview: null, orders: orderHits.length, products: productRows.length, customers: customerRows.length }

  const changeStatus = (ids: string[], next: Status) =>
    setOrders((current) => current.map((order) => (ids.includes(order.id) ? { ...order, status: next } : order)))
  const changeProduct = (id: string, patch: Partial<Product>) =>
    setProducts((current) => current.map((product) => (product.id === id ? { ...product, ...patch } : product)))
  const go = (next: Section) => {
    setSection(next)
    setLimit(PAGE_SIZE)
    setOpen(null)
  }
  const type = (value: string) => {
    setQuery(value)
    setLimit(PAGE_SIZE)
    if (value && section === 'overview') go('orders')
  }

  const pending = orders.filter((order) => order.status === 'pending')
  const settle = (id: string, text: string, undo: () => void) =>
    setResolved((current) => ({
      ...current,
      [id]: {
        text,
        undo: () => {
          undo()
          setResolved(({ [id]: _, ...rest }) => rest)
        },
      },
    }))
  const todos: { id: string; text: string; actions: { label: string; run: () => void }[] }[] = [
    {
      id: 'ship',
      text: pending.length ? `${pending.length} 单等着发货，最早一单是 ${dayFormat.format(dayOf(pending.at(-1)!.daysAgo))}` : '订单都发完了',
      actions: pending.length
        ? [
            {
              label: '全部发货',
              run: () => {
                const ids = pending.map((order) => order.id)
                changeStatus(ids, 'shipped')
                settle('ship', `${ids.length} 单已发货`, () => changeStatus(ids, 'pending'))
              },
            },
            { label: '逐单看', run: () => { setQuery(''); setStatus('pending'); go('orders') } },
          ]
        : [],
    },
    {
      id: 'refund',
      text: `${REFUND_ORDER.customer.name}想退 ${REFUND_ORDER.id}，${money(REFUND_ORDER.total)}，说颜色和照片不一样`,
      actions: [
        {
          label: '同意退款',
          run: () => {
            changeStatus([REFUND_ORDER.id], 'refunded')
            settle('refund', `已退 ${money(REFUND_ORDER.total)} 给${REFUND_ORDER.customer.name}`, () => changeStatus([REFUND_ORDER.id], 'shipped'))
          },
        },
        { label: '不退', run: () => settle('refund', `没有退款给${REFUND_ORDER.customer.name}`, () => {}) },
      ],
    },
    ...PRODUCTS.filter((product) => product.stock <= LOW_STOCK).map((product) => ({
      id: product.id,
      text: `${product.name}只剩 ${products.find((item) => item.id === product.id)!.stock} 件`,
      actions: [
        {
          label: `补 ${RESTOCK} 件`,
          run: () => {
            const stock = products.find((item) => item.id === product.id)!.stock
            changeProduct(product.id, { stock: stock + RESTOCK })
            settle(product.id, `${product.name}补到 ${stock + RESTOCK} 件`, () => changeProduct(product.id, { stock }))
          },
        },
      ],
    })),
  ]

  const figure = METRICS[metric]

  return (
    <div data-slot="store-dashboard" className="glaze-accent-lilac flex flex-col gap-6 text-glaze-n900">
      <Tabs value={section} onValueChange={(next) => go(next as Section)} className="gap-6">
        <header className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">半亩文具</h1>
            <InputGroup surface="white" className="w-full sm:w-64">
              <InputGroupAddon>
                <MagnifyingGlassIcon size={16} />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                value={query}
                onChange={(event) => type(event.target.value)}
                aria-label="搜索订单、商品和顾客"
                placeholder="订单、商品、顾客"
              />
            </InputGroup>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList aria-label="后台" className="max-sm:w-full">
              {([['overview', '概览'], ['orders', '订单'], ['products', '商品'], ['customers', '顾客']] as const).map(([value, label]) => (
                <TabsTrigger key={value} value={value} className="max-sm:gap-1 max-sm:px-2">
                  {label}
                  {search && hits[value] !== null && <span className="text-xs text-glaze-accent-700">{hits[value]}</span>}
                </TabsTrigger>
              ))}
            </TabsList>
            <SegmentedControl
              aria-label="时间范围"
              value={String(range)}
              onValueChange={(value) => { setRange(Number(value) as Range); setLimit(PAGE_SIZE) }}
              options={RANGES.map((days) => ({ value: String(days), label: `${days} 天` }))}
            />
          </div>
        </header>

        <TabsContent value="overview" className="grid grid-cols-1 gap-4 lg:grid-cols-6">
          <Tile render={<section aria-label="经营数据" />} className="min-h-0 min-w-0 justify-start gap-6 lg:col-span-4">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-glaze-n700">
                  {`${figure.label} · ${dayFormat.format(dayOf(range - 1))} – ${dayFormat.format(LAST_DAY)}`}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-glaze-display text-5xl font-bold tracking-tight">{figure.format(now[metric])}</span>
                  <Difference now={now[metric]} before={before[metric]} />
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-glaze-n600">
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-accent-500" />{figure.label}</span>
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-n300" />{`前 ${range} 天`}</span>
              </div>
            </div>
            <LineChart
              key={`${metric}-${range}`}
              data={chart}
              xKey="day"
              series={[
                { dataKey: 'previous', label: `前 ${range} 天`, color: 'var(--glaze-n300)', strokeWidth: 2 },
                { dataKey: 'current', label: figure.label, hue: 'accent', strokeWidth: 2.5 },
              ]}
              yDomain={[0, 'auto']}
              margin={{ left: 20, right: 20 }}
              xTickFormatter={(value) => chart.find((point) => point.day === value)?.tick ?? ''}
              annotations={range === 91 ? undefined : [{ x: weekdayFormat.format(dayOf(SALE_DAY)), label: '双十一', color: 'var(--glaze-n600)' }]}
              valueFormatter={(value) => figure.format(Number(value))}
              className="h-64"
            />
            <div role="group" aria-label="指标" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {(Object.keys(METRICS) as Metric[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={metric === id}
                  onClick={() => setMetric(id)}
                  className="glaze-focus flex cursor-pointer flex-col gap-1 rounded-inner bg-glaze-n25 px-4 py-3 text-start transition-colors first:max-sm:col-span-2 hover:bg-glaze-n50 aria-pressed:bg-glaze-accent-100"
                >
                  <span className="text-sm text-glaze-n700">{METRICS[id].label}</span>
                  <span className="text-xl font-semibold tracking-tight">{METRICS[id].format(now[id])}</span>
                  <Difference now={now[id]} before={before[id]} />
                </button>
              ))}
            </div>
          </Tile>

          <Tile tone="accent" render={<section aria-label="要处理的事" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-2">
            <h2 className="m-0 text-lg font-semibold">要处理的事</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
              {todos.map((todo) => {
                const result = resolved[todo.id]
                return (
                  <li key={todo.id} className="flex flex-col gap-3 rounded-inner bg-glaze-n0 p-4 text-glaze-n900">
                    <span className={cn('text-sm', result && 'text-glaze-n600')}>{result ? result.text : todo.text}</span>
                    {(result || todo.actions.length > 0) && (
                      <span className="flex flex-wrap gap-2">
                        {result ? (
                          <Button variant="secondary" size="sm" onClick={result.undo}>撤销</Button>
                        ) : (
                          todo.actions.map((action, index) => (
                            <Button key={action.label} variant={index ? 'secondary' : 'soft'} size="sm" onClick={action.run}>{action.label}</Button>
                          ))
                        )}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </Tile>

          <Tile render={<section aria-label="卖得最好" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
            <h2 className="m-0 text-lg font-semibold">卖得最好</h2>
            <ShareList
              total={now.sales}
              rows={sold.sales.slice(0, 5).map(([id, value]) => ({ name: products.find((product) => product.id === id)!.name, note: `${sold.units.get(id)} 件`, value }))}
            />
          </Tile>
          <Tile render={<section aria-label="顾客从哪来" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="m-0 text-lg font-semibold">顾客从哪来</h2>
              <span className="text-xs text-glaze-n600">{`${customers.length} 位顾客下单，${returning} 位是回头客`}</span>
            </div>
            <ShareList total={now.sales} rows={sources.map(([name, value]) => ({ name, value }))} />
          </Tile>
        </TabsContent>

        <TabsContent value="orders">
          <Tile className="min-h-0 min-w-0 justify-start gap-4">
            <SegmentedControl<Status | 'all'>
              size="sm"
              aria-label="订单状态"
              value={status}
              onValueChange={(value) => { setStatus(value); setLimit(PAGE_SIZE) }}
              options={(['all', 'pending', 'shipped', 'done', 'refunded'] as const).map((id) => ({
                value: id,
                label: id === 'all' ? '全部' : STATUS_LABELS[id],
                badge: id === 'all' ? orderHits.length : orderHits.filter((order) => order.status === id).length,
              }))}
            />
            {orderRows.length === 0 ? (
              <Nothing onClear={() => { setQuery(''); setStatus('all') }} />
            ) : (
              <Table className="max-sm:[&_:is(td,th)]:px-2">
                <TableHeader>
                  <TableRow>
                    <TableHead>订单</TableHead>
                    <TableHead className="max-md:hidden">下单时间</TableHead>
                    <TableHead>顾客</TableHead>
                    <TableHead className="max-lg:hidden">商品</TableHead>
                    <TableHead className="text-end">金额</TableHead>
                    <TableHead className="sm:w-44">状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orderRows.slice(0, limit).map((order) => (
                    <React.Fragment key={order.id}>
                      <TableRow data-state={open === order.id ? 'selected' : undefined} className="h-14">
                        <TableCell>
                          <button
                            type="button"
                            aria-expanded={open === order.id}
                            onClick={() => setOpen(open === order.id ? null : order.id)}
                            className="glaze-focus glaze-hit-area flex cursor-pointer items-center gap-1.5 rounded-thumb font-medium [--glaze-hit-size:32px]"
                          >
                            <CaretDownIcon size={14} aria-hidden className={cn('transition-transform', open !== order.id && '-rotate-90')} />
                            {order.id}
                          </button>
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-glaze-n700 max-md:hidden">{`${dayFormat.format(dayOf(order.daysAgo))} ${order.time}`}</TableCell>
                        <TableCell className="whitespace-nowrap">{order.customer.name}</TableCell>
                        <TableCell className="max-w-72 truncate text-glaze-n700 max-lg:hidden">{order.lines.map((line) => line.name).join('、')}</TableCell>
                        <TableCell className="text-end font-medium">{money(order.total)}</TableCell>
                        <TableCell className="py-0">
                          <span className="flex items-center justify-between gap-2">
                            {/* On phones the button alone says the order is waiting */}
                            <StatusPill status={STATUS_PILLS[order.status]} size="sm" className={cn(order.status === 'pending' && 'max-sm:hidden')}>
                              {STATUS_LABELS[order.status]}
                            </StatusPill>
                            {order.status === 'pending' && (
                              <Button variant="soft" size="sm" aria-label={`发货 ${order.id}`} onClick={() => changeStatus([order.id], 'shipped')}>发货</Button>
                            )}
                          </span>
                        </TableCell>
                      </TableRow>
                      {open === order.id && (
                        <TableRow className="hover:bg-transparent">
                          <TableCell colSpan={6}>
                            <div className="grid gap-x-12 gap-y-4 rounded-inner bg-glaze-n25 p-4 md:grid-cols-[minmax(0,26rem)_1fr]">
                              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                                {order.lines.map((line) => (
                                  <li key={line.product} className="flex gap-4">
                                    <span className="flex-1">{line.name}</span>
                                    <span className="text-glaze-n600">{money(line.price)} × {line.quantity}</span>
                                    <span className="w-14 text-end">{money(line.price * line.quantity)}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="flex flex-col items-start gap-2">
                                <span>{`寄往${order.customer.city}`}</span>
                                <span className="text-glaze-n700">{`从${order.customer.source}来`}</span>
                                {order.status === 'shipped' && <Button variant="secondary" size="sm" onClick={() => changeStatus([order.id], 'pending')}>退回待发货</Button>}
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            )}
            {orderRows.length > 0 && <More shown={limit} total={orderRows.length} onMore={() => setLimit(limit + PAGE_SIZE)} />}
          </Tile>
        </TabsContent>

        <TabsContent value="products">
          <Tile className="min-h-0 min-w-0 justify-start gap-4">
            {productRows.length === 0 ? (
              <Nothing onClear={() => setQuery('')} />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>商品</TableHead>
                    <TableHead>价格</TableHead>
                    <TableHead>库存</TableHead>
                    <TableHead className="text-end max-sm:hidden">{`${range} 天卖出`}</TableHead>
                    <TableHead className="text-end max-sm:hidden">销售额</TableHead>
                    <TableHead className="text-end max-md:hidden">还能卖</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productRows.map((product) => {
                    const units = sold.units.get(product.id) ?? 0
                    const low = product.stock <= LOW_STOCK
                    return (
                      <TableRow key={product.id}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        {(['price', 'stock'] as const).map((field) => (
                          <TableCell key={field} className="py-2">
                            <InlineEdit
                              className="max-w-none"
                              value={String(product[field])}
                              onValueCommitted={(value) => {
                                const next = Math.round(Number(value))
                                if (Number.isFinite(next) && next >= (field === 'price' ? 1 : 0)) changeProduct(product.id, { [field]: next })
                              }}
                            >
                              <InlineEditPreview
                                aria-label={field === 'price' ? `修改${product.name}的价格，现在 ${money(product.price)}` : `修改${product.name}的库存，现在 ${product.stock} 件`}
                                className={cn('glaze-hit-area -ms-2 max-w-none [--glaze-hit-size:32px]', field === 'stock' && low && 'font-medium text-glaze-peach-700')}
                              >
                                {field === 'price' ? money(product.price) : count(product.stock)}
                              </InlineEditPreview>
                              <InlineEditInput inputMode="numeric" aria-label={field === 'price' ? '价格' : '库存'} className="-ms-2 w-20 min-w-0" />
                            </InlineEdit>
                          </TableCell>
                        ))}
                        <TableCell className="text-end max-sm:hidden">{count(units)}</TableCell>
                        <TableCell className="text-end font-medium max-sm:hidden">{money(sold.sales.find(([id]) => id === product.id)?.[1] ?? 0)}</TableCell>
                        <TableCell className={cn('text-end max-md:hidden', low ? 'font-medium text-glaze-peach-700' : 'text-glaze-n700')}>
                          {!units ? '—' : product.stock * range < units ? '不到 1 天' : `${Math.floor((product.stock * range) / units)} 天`}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            )}
          </Tile>
        </TabsContent>

        <TabsContent value="customers">
          <Tile className="min-h-0 min-w-0 justify-start gap-4">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <span className="text-sm text-glaze-n700">{`${customers.length} 位顾客下单，${returning} 位是回头客`}</span>
              <SegmentedControl<'spent' | 'recent'>
                size="sm"
                aria-label="排序"
                value={customerSort}
                onValueChange={setCustomerSort}
                options={[{ value: 'spent', label: '消费最多' }, { value: 'recent', label: '最近下单' }]}
              />
            </div>
            {customerRows.length === 0 ? (
              <Nothing onClear={() => setQuery('')} />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>顾客</TableHead>
                    <TableHead className="max-sm:hidden">城市</TableHead>
                    <TableHead className="max-md:hidden">来源</TableHead>
                    <TableHead className="max-md:hidden">最近下单</TableHead>
                    <TableHead className="text-end">消费</TableHead>
                    <TableHead className="w-28 text-end">订单</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerRows.slice(0, limit).map((row) => (
                    <TableRow key={row.customer.id} className="h-13">
                      <TableCell className="whitespace-nowrap">
                        <span className="font-medium">{row.customer.name}</span>
                        {!row.returning && <span className="ms-2 text-xs text-glaze-n600">新客</span>}
                      </TableCell>
                      <TableCell className="text-glaze-n700 max-sm:hidden">{row.customer.city}</TableCell>
                      <TableCell className="text-glaze-n700 max-md:hidden">{row.customer.source}</TableCell>
                      <TableCell className="text-glaze-n700 max-md:hidden">{dayFormat.format(dayOf(row.last))}</TableCell>
                      <TableCell className="text-end font-medium">{money(row.spent)}</TableCell>
                      <TableCell className="py-0 text-end">
                        <Button
                          variant="secondary"
                          size="sm"
                          aria-label={`${row.orders} 单，查看${row.customer.name}的订单`}
                          onClick={() => { setQuery(row.customer.name); setStatus('all'); go('orders') }}
                        >
                          {`${row.orders} 单`}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            {customerRows.length > 0 && <More shown={limit} total={customerRows.length} onMore={() => setLimit(limit + PAGE_SIZE)} />}
          </Tile>
        </TabsContent>
      </Tabs>
    </div>
  )
}
