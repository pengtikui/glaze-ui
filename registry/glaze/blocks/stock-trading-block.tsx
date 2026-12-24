import * as React from 'react'
import { WalletIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  CandlestickChartCard,
  type Candle,
  type CandlestickPeriod,
} from '@/components/cards/candlestick-chart-card'
import { OrderBookCard, type OrderBookLevel } from '@/components/cards/order-book-card'
import { TradeTicketCard, type TradeOrder } from '@/components/cards/trade-ticket-card'
import { TransactionListCard, type TransactionItem } from '@/components/cards/transaction-list-card'
import { WatchlistCard } from '@/components/cards/watchlist-card'
import { Grid } from '@/components/ui/grid'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type StockTradingBlockChangeEventDetails = ChangeEventDetails<'none'>

export interface TradingInstrument {
  /** Security code */
  symbol: string
  /** Security name */
  name: string
  /** Last traded price */
  price: number
  /** Daily change percentage (e.g. `1.24` means +1.24%) */
  changePct: number
  /** Watchlist group IDs it belongs to */
  groups: string[]
  /** Shares currently held */
  holding?: number
  /** Chart periods with their candles; sample candles are generated when omitted */
  periods?: CandlestickPeriod[]
  /** Recent closes for the watchlist sparkline; taken from the first period when omitted */
  points?: number[]
  /** Sell side of the order book; sample levels are generated when omitted */
  asks?: OrderBookLevel[]
  /** Buy side of the order book; sample levels are generated when omitted */
  bids?: OrderBookLevel[]
}

export interface TradingGroup {
  /** Group ID */
  id: string
  /** Group name */
  label: string
}

export interface StockTradingOrder extends TradeOrder {
  /** Traded symbol */
  symbol: string
  /** Estimated fee */
  fee: number
}

export interface StockTradingBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Watchlist group definitions */
  groups?: TradingGroup[]
  /** Tradable securities */
  instruments?: TradingInstrument[]
  /** Initially selected symbol; defaults to the first in the list */
  defaultSymbol?: string
  /** Available cash; pass it together with onCashChange to control the balance */
  cash?: number
  /** Initial available cash */
  defaultCash?: number
  /** Called with the next balance after an order is submitted */
  onCashChange?: (cash: number, eventDetails: StockTradingBlockChangeEventDetails) => void
  /** Shares held per symbol; pass it together with onHoldingsChange to control positions */
  holdings?: Record<string, number>
  /** Shares held per symbol at the start; without it each instrument's holding is used */
  defaultHoldings?: Record<string, number>
  /** Called with the next positions after an order is submitted */
  onHoldingsChange?: (holdings: Record<string, number>, eventDetails: StockTradingBlockChangeEventDetails) => void
  /** Rows of today's order list; pass it together with onOrdersChange to control the list */
  orders?: TransactionItem[]
  /** Rows the order list starts with when it manages the list itself */
  defaultOrders?: TransactionItem[]
  /** Called with the next rows after an order is submitted */
  onOrdersChange?: (orders: TransactionItem[], eventDetails: StockTradingBlockChangeEventDetails) => void
  /** Trading fee rate */
  feeRate?: number
  /** Shares per lot */
  lotSize?: number
  /** Called when the current symbol changes */
  onSymbolChange?: (symbol: string) => void
  /** Called when a buy or sell order is submitted */
  onOrder?: (order: StockTradingOrder) => void
}

const DEFAULT_GROUPS: TradingGroup[] = [
  { id: 'holding', label: '持仓' },
  { id: 'watch', label: '自选' },
  { id: 'hot', label: '热门' },
]

const DEFAULT_INSTRUMENTS: TradingInstrument[] = [
  { symbol: '600519', name: '贵州茅台', price: 1688.2, changePct: 1.24, groups: ['holding', 'watch'], holding: 200 },
  { symbol: '300750', name: '宁德时代', price: 268.5, changePct: 2.86, groups: ['holding', 'watch'], holding: 1200 },
  { symbol: '600036', name: '招商银行', price: 38.62, changePct: -0.44, groups: ['holding', 'watch'], holding: 3200 },
  { symbol: '002594', name: '比亚迪', price: 312.4, changePct: 0.92, groups: ['watch', 'hot'] },
  { symbol: '601318', name: '中国平安', price: 52.18, changePct: -1.36, groups: ['holding', 'watch'], holding: 1500 },
  { symbol: '688981', name: '中芯国际', price: 96.75, changePct: 4.12, groups: ['watch', 'hot'] },
  { symbol: '000858', name: '五粮液', price: 148.36, changePct: 0.82, groups: ['holding'], holding: 600 },
  { symbol: '600900', name: '长江电力', price: 28.94, changePct: 0.21, groups: ['holding'], holding: 5000 },
  { symbol: '002371', name: '北方华创', price: 428.6, changePct: 3.05, groups: ['hot'] },
  { symbol: '300308', name: '中际旭创', price: 142.6, changePct: 5.21, groups: ['hot'] },
  { symbol: '601012', name: '隆基绿能', price: 18.42, changePct: -2.38, groups: ['hot'] },
  { symbol: '600276', name: '恒瑞医药', price: 47.93, changePct: -1.16, groups: ['hot'] },
]

const DEFAULT_ORDERS: TransactionItem[] = [
  { id: 'seed-1', type: 'buy', title: '买入 招商银行', sub: '600036 · 1,000 股 @ 38.58', amount: '-¥38,580.00', time: '10:42' },
  { id: 'seed-2', type: 'sell', title: '卖出 宁德时代', sub: '300750 · 200 股 @ 267.90', amount: '+¥53,580.00', time: '09:35' },
  { id: 'seed-3', type: 'dividend', title: '分红 长江电力', sub: '600900 · 每 10 股派 8.20 元', amount: '+¥4,100.00', time: '昨天' },
]

const money = (value: number) =>
  value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Deterministic pseudo-random stream so server and client render identical demo data. */
function seeded(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

const hash = (text: string) => [...text].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) >>> 0, 7)

const pad = (n: number) => String(n).padStart(2, '0')

/** Trailing period labels ending on a fixed session date (no `Date.now()`, keeps SSR stable). */
function buildLabels(count: number, mode: 'day' | 'week' | 'month') {
  const cursor = new Date(Date.UTC(2026, 11, 4))
  const labels: string[] = []
  for (let i = 0; i < count; i++) {
    labels.unshift(
      mode === 'month'
        ? `${cursor.getUTCFullYear()}-${pad(cursor.getUTCMonth() + 1)}`
        : `${pad(cursor.getUTCMonth() + 1)}-${pad(cursor.getUTCDate())}`,
    )
    if (mode === 'month') cursor.setUTCMonth(cursor.getUTCMonth() - 1)
    else if (mode === 'week') cursor.setUTCDate(cursor.getUTCDate() - 7)
    else {
      do cursor.setUTCDate(cursor.getUTCDate() - 1)
      while (cursor.getUTCDay() === 0 || cursor.getUTCDay() === 6)
    }
  }
  return labels
}

const LABELS = {
  day: buildLabels(40, 'day'),
  week: buildLabels(40, 'week'),
  month: buildLabels(40, 'month'),
}

/** Random-walk OHLCV series rescaled so the final close equals `lastClose`. */
function buildCandles(
  rand: () => number,
  labels: string[],
  lastClose: number,
  volatility: number,
  baseVolume: number,
): Candle[] {
  let prev = 100
  const raw = labels.map((t) => {
    const o = prev * (1 + (rand() - 0.5) * volatility * 0.4)
    const drift = (rand() - 0.46) * volatility * 2
    const c = o * (1 + drift)
    const h = Math.max(o, c) * (1 + rand() * volatility * 0.6)
    const l = Math.min(o, c) * (1 - rand() * volatility * 0.6)
    const v = Math.round(baseVolume * (0.55 + rand() * 0.9 + Math.abs(drift) * 18))
    prev = c
    return { t, o, h, l, c, v }
  })
  const k = lastClose / prev
  const fit = (n: number) => Math.round(n * k * 100) / 100
  return raw.map((d) => ({ t: d.t, o: fit(d.o), h: fit(d.h), l: fit(d.l), c: fit(d.c), v: d.v }))
}

interface InstrumentSeries {
  periods: CandlestickPeriod[]
  /** Last daily closes, drawn as the watchlist sparkline. */
  points: number[]
  asks: OrderBookLevel[]
  bids: OrderBookLevel[]
}

/** Pin the previous close so the chart's day change agrees with the quoted `changePct`. */
function alignDayChange(candles: Candle[], price: number, changePct: number): Candle[] {
  if (candles.length < 2) return candles
  const round = (n: number) => Math.round(n * 100) / 100
  const prevClose = round(price / (1 + changePct / 100))
  const next = candles.slice()
  const prev = next[next.length - 2]
  const last = next[next.length - 1]
  next[next.length - 2] = {
    ...prev,
    c: prevClose,
    h: Math.max(prev.h, prev.o, prevClose),
    l: Math.min(prev.l, prev.o, prevClose),
  }
  const open = round(prevClose + (price - prevClose) * 0.15)
  const spread = Math.abs(price - prevClose) * 0.12 + price * 0.0015
  next[next.length - 1] = {
    ...last,
    o: open,
    c: price,
    h: round(Math.max(open, price) + spread),
    l: round(Math.min(open, price) - spread),
  }
  return next
}

function buildSeries(instrument: TradingInstrument): InstrumentSeries {
  const rand = seeded(hash(instrument.symbol))
  const volume = Math.round(40000 + rand() * 260000)
  const daily = buildCandles(rand, LABELS.day, instrument.price, 0.016, volume)
  const periods: CandlestickPeriod[] = [
    { id: 'day', label: '日K', candles: alignDayChange(daily, instrument.price, instrument.changePct) },
    { id: 'week', label: '周K', candles: buildCandles(rand, LABELS.week, instrument.price, 0.032, volume * 5) },
    { id: 'month', label: '月K', candles: buildCandles(rand, LABELS.month, instrument.price, 0.06, volume * 21) },
  ]
  const tick = instrument.price >= 500 ? 0.1 : instrument.price >= 50 ? 0.05 : 0.01
  const level = (offset: number): OrderBookLevel => ({
    price: Math.round((instrument.price + offset * tick) * 100) / 100,
    size: Math.round(12 + rand() * 320),
  })
  const asks = [1, 2, 3, 4, 5].map((i) => level(i))
  const bids = [0, 1, 2, 3, 4].map((i) => level(-i))
  const shown = instrument.periods ?? periods
  return {
    periods: shown,
    points: instrument.points ?? shown[0]?.candles.slice(-9).map((c) => c.c) ?? [],
    asks: instrument.asks ?? asks,
    bids: instrument.bids ?? bids,
  }
}

export function StockTradingBlock({
  title = '股票交易台',
  subtitle,
  groups = DEFAULT_GROUPS,
  instruments = DEFAULT_INSTRUMENTS,
  defaultSymbol,
  cash: cashProp,
  defaultCash = 286500,
  onCashChange,
  holdings: holdingsProp,
  defaultHoldings,
  onHoldingsChange,
  orders: ordersProp,
  defaultOrders = DEFAULT_ORDERS,
  onOrdersChange,
  feeRate = 0.0003,
  lotSize = 100,
  onSymbolChange,
  onOrder,
  className,
  ...props
}: StockTradingBlockProps) {
  const toast = useToast()
  const [symbol, setSymbol] = React.useState(defaultSymbol ?? instruments[0]?.symbol ?? '')
  const [listGroup, setListGroup] = React.useState(
    () => instruments.find((item) => item.symbol === symbol)?.groups[0] ?? groups[0]?.id ?? '',
  )
  const [cash, setCash] = useControllableState<number, StockTradingBlockChangeEventDetails>(
    cashProp,
    defaultCash,
    onCashChange,
  )
  const [holdings, setHoldings] = useControllableState<Record<string, number>, StockTradingBlockChangeEventDetails>(
    holdingsProp,
    defaultHoldings ?? Object.fromEntries(instruments.map((item) => [item.symbol, item.holding ?? 0])),
    onHoldingsChange,
  )
  const [orders, setOrders] = useControllableState<TransactionItem[], StockTradingBlockChangeEventDetails>(
    ordersProp,
    defaultOrders,
    onOrdersChange,
  )

  // A symbol picked outside the block (search, screener, movers) also brings its list into view.
  React.useEffect(() => {
    if (!defaultSymbol) return
    setSymbol(defaultSymbol)
    const target = instruments.find((item) => item.symbol === defaultSymbol)
    if (target) setListGroup((prev) => (target.groups.includes(prev) ? prev : (target.groups[0] ?? prev)))
  }, [defaultSymbol, instruments])

  const series = React.useMemo(
    () => new Map(instruments.map((item) => [item.symbol, buildSeries(item)])),
    [instruments],
  )

  const watchGroups = React.useMemo(
    () =>
      groups.map((group) => ({
        id: group.id,
        label: group.label,
        items: instruments
          .filter((item) => item.groups.includes(group.id))
          .map((item) => ({
            symbol: item.symbol,
            name: item.name,
            price: item.price,
            changePct: item.changePct,
            points: series.get(item.symbol)?.points ?? [],
          })),
      })),
    [groups, instruments, series],
  )

  const active = instruments.find((item) => item.symbol === symbol) ?? instruments[0]
  const activeSeries = active ? series.get(active.symbol) : undefined
  if (!active || !activeSeries) return null

  const select = (next: string) => {
    setSymbol(next)
    onSymbolChange?.(next)
  }

  const submit = (order: TradeOrder) => {
    const fee = Math.round(order.amount * feeRate * 100) / 100
    const buying = order.side === 'buy'
    setCash(buying ? cash - order.amount - fee : cash + order.amount - fee, createChangeEventDetails('none'))
    setHoldings(
      {
        ...holdings,
        [active.symbol]: (holdings[active.symbol] ?? 0) + (buying ? order.quantity : -order.quantity),
      },
      createChangeEventDetails('none'),
    )
    setOrders(
      [
        {
          id: `order-${orders.length + 1}`,
          type: order.side,
          title: `${buying ? '买入' : '卖出'} ${active.name}`,
          sub: `${active.symbol} · ${order.quantity.toLocaleString('zh-CN')} 股 @ ${order.price.toFixed(2)}`,
          amount: `${buying ? '-' : '+'}¥${money(order.amount)}`,
          time: '刚刚',
        },
        ...orders,
      ],
      createChangeEventDetails('none'),
    )
    toast({
      title: `${buying ? '买入' : '卖出'}委托已提交`,
      description: `${active.name} ${order.quantity.toLocaleString('zh-CN')} 股 · 成交额 ¥${money(order.amount)} · 手续费 ¥${money(fee)}`,
      status: 'normal',
    })
    onOrder?.({ ...order, symbol: active.symbol, fee })
  }

  return (
    <section
      data-slot="stock-trading-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-sm leading-5 text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status="normal">沪深 · 交易中</StatusPill>
          <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-glaze-n0 px-3 text-sm leading-5 text-glaze-n700">
            <WalletIcon size={14} weight="bold" />
            可用资金
            <span className="font-glaze-mono font-bold text-glaze-n900 tabular-nums">¥{money(cash)}</span>
          </span>
        </div>
      </div>

      <Grid>
        <WatchlistCard
          title="行情列表"
          groups={watchGroups}
          group={listGroup}
          onGroupChange={setListGroup}
          selected={active.symbol}
          onSelect={select}
        />
        <CandlestickChartCard
          key={`chart-${active.symbol}`}
          symbol={active.symbol}
          name={active.name}
          periods={activeSeries.periods}
          defaultPeriod="day"
        />
        <OrderBookCard
          symbol={active.symbol}
          lastPrice={active.price}
          changePct={active.changePct}
          asks={activeSeries.asks}
          bids={activeSeries.bids}
        />
        <TradeTicketCard
          key={`ticket-${active.symbol}`}
          symbol={active.symbol}
          name={active.name}
          lastPrice={active.price}
          available={cash}
          holding={holdings[active.symbol] ?? 0}
          lotSize={lotSize}
          feeRate={feeRate}
          defaultQuantity={lotSize}
          onSubmit={submit}
        />
        <TransactionListCard title="今日委托" subtitle={`共 ${orders.length} 笔`} transactions={orders} maxItems={6} />
      </Grid>
    </section>
  )
}
