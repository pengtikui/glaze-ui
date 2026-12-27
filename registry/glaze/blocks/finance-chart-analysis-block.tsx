import * as React from 'react'
import { BellRingingIcon, ChartBarIcon, GridFourIcon, MagnifyingGlassMinusIcon, MagnifyingGlassPlusIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { TREND_HUES, type Hue } from '@/lib/tokens'

export type FinanceChartAnalysisBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'drag' | 'keyboard'>

export interface FinanceChartAnalysisBlockProps extends React.ComponentProps<'section'> {
  /** Symbols in the tab strip, each with its candles per interval */
  symbols?: ChartSymbol[]
  /** Symbol shown first */
  defaultSymbol?: string
  /** Alert prices keyed by symbol code; pass it together with onAlertsChange to control them */
  alerts?: Record<string, number[]>
  /** Alert prices the block starts with when it manages them itself */
  defaultAlerts?: Record<string, number[]>
  /** Called with the alert prices of every symbol when one is added, moved, or removed */
  onAlertsChange?: (
    alerts: Record<string, number[]>,
    eventDetails: FinanceChartAnalysisBlockChangeEventDetails,
  ) => void
}

export type ChartInterval = 'hour' | 'day' | 'week'

export interface ChartSymbol {
  /** Ticker code; identifies the symbol */
  code: string
  /** Display name */
  name: string
  /** Candles per interval, oldest first; the last one is the current price */
  candles: Record<ChartInterval, CandlestickPoint[]>
}

const INTERVALS: { value: ChartInterval; label: string }[] = [
  { value: 'hour', label: '1 小时' },
  { value: 'day', label: '日线' },
  { value: 'week', label: '周线' },
]

const AVERAGES: { period: number; hue: Hue }[] = [
  { period: 5, hue: 'lemon' },
  { period: 20, hue: 'lilac' },
  { period: 60, hue: 'sky' },
]

const VISIBLE = [32, 48, 72, 110]

/** Sample candles that end at `last`; the same seed always gives the same chart */
function sampleCandles(seed: number, last: number, interval: ChartInterval): CandlestickPoint[] {
  const random = (i: number) => {
    const wave = Math.sin(seed * 91.7 + i * 12.9898) * 43758.5453
    return wave - Math.floor(wave)
  }
  const swing = { hour: 0.006, day: 0.018, week: 0.04 }[interval]
  const pad = (value: number) => String(value).padStart(2, '0')
  let close = last
  return Array.from({ length: 110 }, (_, i) => {
    const drift = Math.sin((i + seed * 7) / 11) * swing * 0.7
    const open = close / (1 + (random(i) - 0.48) * swing * 1.6 + drift)
    const high = Math.max(open, close) * (1 + random(i + 200) * swing * 0.7)
    const low = Math.min(open, close) * (1 - random(i + 400) * swing * 0.7)
    const date = new Date(2026, 10, 20, 15)
    if (interval === 'hour') {
      date.setDate(date.getDate() - Math.floor(i / 5))
      date.setHours(15 - (i % 5))
    } else date.setDate(date.getDate() - i * (interval === 'week' ? 7 : 1))
    const day = `${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
    const time =
      interval === 'hour' ? `${day} ${date.getHours()}:00` : interval === 'week' ? `${date.getFullYear() % 100}/${day}` : day
    const volume = Math.round((0.5 + random(i + 600)) * 2_400_000 * (1 + Math.abs(close - open) / close / swing))
    const point = { time, open, high, low, close, volume }
    close = open
    return point
  }).reverse()
}

const sample = (code: string, name: string, seed: number, last: number): ChartSymbol => ({
  code,
  name,
  candles: {
    hour: sampleCandles(seed, last, 'hour'),
    day: sampleCandles(seed + 1, last, 'day'),
    week: sampleCandles(seed + 2, last, 'week'),
  },
})

const DEFAULT_SYMBOLS: ChartSymbol[] = [
  sample('688301', '澄海芯片', 3, 86.42),
  sample('300815', '青禾生物', 8, 41.07),
  sample('601377', '远山能源', 14, 12.86),
  sample('002594', '云帆汽车', 21, 238.5),
  sample('600519', '南窗酒业', 27, 1482),
]

const changeOf = (candles: CandlestickPoint[]) => {
  const last = candles.at(-1)
  const before = candles.at(-2)
  return last && before ? (last.close / before.close - 1) * 100 : 0
}
const trendOf = (value: number) => (value >= 0 ? TREND_HUES.up : TREND_HUES.down)
const signed = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`

export function FinanceChartAnalysisBlock({
  symbols = DEFAULT_SYMBOLS,
  defaultSymbol = symbols[0]?.code,
  alerts: alertsProp,
  defaultAlerts,
  onAlertsChange,
  className,
  ...props
}: FinanceChartAnalysisBlockProps) {
  const [code, setCode] = React.useState(defaultSymbol)
  const [interval, setInterval] = React.useState<ChartInterval>('day')
  const [averages, setAverages] = React.useState<number[]>([5, 20])
  const [showVolume, setShowVolume] = React.useState(true)
  const [showGrid, setShowGrid] = React.useState(true)
  const [zoom, setZoom] = React.useState(2)
  const symbol = symbols.find((item) => item.code === code) ?? symbols[0]!
  const all = symbol.candles[interval]
  const last = all.at(-1)!
  const change = changeOf(all)
  // Without alerts from outside, the first symbol starts with one alert a little above its price
  const [alerts, setAlerts] = useControllableState<Record<string, number[]>, FinanceChartAnalysisBlockChangeEventDetails>(
    alertsProp,
    defaultAlerts ?? { [symbol.code]: [Number((last.close * 1.04).toFixed(2))] },
    onAlertsChange,
  )
  const prices = alerts[symbol.code] ?? []

  const visible = React.useMemo(() => all.slice(-VISIBLE[zoom]!), [all, zoom])
  const lines = React.useMemo(() => AVERAGES.filter((item) => averages.includes(item.period)), [averages])

  // Same price range as CandlestickChart, which leaves room for the volume bars at the bottom
  const low = Math.min(...visible.map((point) => point.low))
  const high = Math.max(...visible.map((point) => point.high))
  const span = high - low || 1
  const bottom = low - span * (showVolume ? 0.34 : 0.06)
  const top = high + span * 0.06

  const saveAlerts = (next: number[], eventDetails: FinanceChartAnalysisBlockChangeEventDetails) =>
    setAlerts({ ...alerts, [symbol.code]: next }, eventDetails)
  const addAlert = (event: React.MouseEvent) =>
    saveAlerts(
      [...prices, Number((low + span * (0.8 - (prices.length % 4) * 0.16)).toFixed(2))],
      createChangeEventDetails('item-press', event),
    )
  const toggleAverage = (period: number) =>
    setAverages((current) => (current.includes(period) ? current.filter((item) => item !== period) : [...current, period]))

  const facts = [
    { label: '开盘', value: last.open.toFixed(2) },
    { label: '最高', value: last.high.toFixed(2) },
    { label: '最低', value: last.low.toFixed(2) },
    { label: '成交量', value: `${((last.volume ?? 0) / 10_000).toFixed(0)} 万` },
    {
      label: '离提醒最近',
      value: prices.length ? signed(prices.map((price) => (price / last.close - 1) * 100).sort((a, b) => Math.abs(a) - Math.abs(b))[0]!) : '—',
    },
  ]

  return (
    <section
      data-slot="finance-chart-analysis-block"
      // Stays dark in both color modes
      className={cn('dark overflow-hidden rounded-tile bg-glaze-canvas text-glaze-n900', className)}
      {...props}
    >
      <nav aria-label="股票" className="flex overflow-x-auto bg-glaze-n0">
        {symbols.map((item) => {
          const itemChange = changeOf(item.candles.day)
          const selected = item.code === symbol.code
          return (
            <button
              key={item.code}
              type="button"
              aria-pressed={selected}
              onClick={() => setCode(item.code)}
              className={cn(
                'flex min-w-36 flex-1 cursor-pointer flex-col gap-0.5 px-5 py-3.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                selected ? 'bg-glaze-canvas' : 'hover:bg-glaze-n25',
              )}
            >
              <span className={cn('text-sm font-medium', !selected && 'text-glaze-n600')}>{item.name}</span>
              <span className="flex items-baseline justify-between gap-3 text-sm tabular-nums">
                {item.candles.day.at(-1)!.close.toFixed(2)}
                <span className="text-xs" style={{ color: trendOf(itemChange)[700] }}>
                  <bdi dir="ltr">{signed(itemChange)}</bdi>
                </span>
              </span>
            </button>
          )
        })}
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-5 pt-6 pb-4">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span
            className="font-glaze-display text-5xl font-bold tracking-tight tabular-nums sm:text-6xl"
            style={{ color: trendOf(change)[500] }}
          >
            {last.close.toFixed(2)}
          </span>
          <span className="text-lg font-semibold tabular-nums" style={{ color: trendOf(change)[700] }}>
            <bdi dir="ltr">{signed(change)}</bdi>
          </span>
          <span className="text-sm text-glaze-n600">
            {symbol.name} <span className="font-glaze-mono">{symbol.code}</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl aria-label="周期" size="sm" options={INTERVALS} value={interval} onValueChange={setInterval} />
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger className="h-7 px-3 text-xs">均线</MenubarTrigger>
              <MenubarContent>
                {AVERAGES.map(({ period }) => (
                  <MenubarCheckboxItem key={period} checked={averages.includes(period)} onCheckedChange={() => toggleAverage(period)}>
                    MA{period}
                  </MenubarCheckboxItem>
                ))}
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger className="h-7 px-3 text-xs">提醒</MenubarTrigger>
              <MenubarContent>
                <MenubarItem onClick={addAlert}>添加提醒</MenubarItem>
                <MenubarSeparator />
                <MenubarItem
                  disabled={!prices.length}
                  onClick={(event) => saveAlerts([], createChangeEventDetails('item-press', event))}
                >
                  全部删除
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>
      </div>

      <div className="flex">
        <Toolbar
          orientation="vertical"
          aria-label="图表工具"
          className="ms-2 flex-col flex-nowrap self-start rounded-overlay p-1 sm:ms-3"
        >
          <ToolbarButton aria-label="添加提醒" className="w-8 px-0" onClick={addAlert}>
            <BellRingingIcon size={18} />
          </ToolbarButton>
          <ToolbarSeparator className="mx-0 my-1 h-px w-4" />
          {AVERAGES.map(({ period }) => (
            <ToolbarButton
              key={period}
              aria-label={`MA ${period}`}
              aria-pressed={averages.includes(period)}
              className="w-8 px-0 text-xs tabular-nums"
              onClick={() => toggleAverage(period)}
            >
              {period}
            </ToolbarButton>
          ))}
          <ToolbarSeparator className="mx-0 my-1 h-px w-4" />
          <ToolbarButton aria-label="成交量" aria-pressed={showVolume} className="w-8 px-0" onClick={() => setShowVolume(!showVolume)}>
            <ChartBarIcon size={18} />
          </ToolbarButton>
          <ToolbarButton aria-label="网格" aria-pressed={showGrid} className="w-8 px-0" onClick={() => setShowGrid(!showGrid)}>
            <GridFourIcon size={18} />
          </ToolbarButton>
          <ToolbarSeparator className="mx-0 my-1 h-px w-4" />
          <ToolbarButton aria-label="放大" disabled={zoom === 0} className="w-8 px-0" onClick={() => setZoom(zoom - 1)}>
            <MagnifyingGlassPlusIcon size={18} />
          </ToolbarButton>
          <ToolbarButton
            aria-label="缩小"
            disabled={zoom === VISIBLE.length - 1}
            className="w-8 px-0"
            onClick={() => setZoom(zoom + 1)}
          >
            <MagnifyingGlassMinusIcon size={18} />
          </ToolbarButton>
        </Toolbar>

        <div className="relative h-100 min-w-0 flex-1 sm:h-120">
          <CandlestickChart
            data={visible}
            averages={lines}
            showVolume={showVolume}
            showGrid={showGrid}
            className="h-full w-full"
          />
          {/* Covers the plot: CandlestickChart keeps 8px above it and 30px for the dates below */}
          <div className="pointer-events-none absolute inset-x-0 top-2 bottom-7.5">
            {prices.map((price, i) =>
              price > bottom && price < top ? (
                <AlertLine
                  key={i}
                  price={price}
                  range={[bottom, top]}
                  onPriceChange={(next, eventDetails) =>
                    saveAlerts(
                      prices.map((item, j) => (j === i ? next : item)),
                      eventDetails,
                    )
                  }
                  onRemove={(event) =>
                    saveAlerts(
                      prices.filter((_, j) => j !== i),
                      createChangeEventDetails('item-press', event),
                    )
                  }
                />
              ) : null,
            )}
          </div>
        </div>
      </div>

      <dl className="m-0 mt-2 grid grid-cols-2 bg-glaze-n0 sm:grid-cols-5">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1 px-5 py-4 last:max-sm:col-span-2">
            <dt className="text-xs text-glaze-n600">{fact.label}</dt>
            <dd className="m-0 text-xl font-semibold tabular-nums"><bdi dir="ltr">{fact.value}</bdi></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

interface AlertLineProps {
  price: number
  /** Prices at the bottom and top edge of the plot */
  range: [number, number]
  onPriceChange: (price: number, eventDetails: FinanceChartAnalysisBlockChangeEventDetails) => void
  onRemove: (event: React.MouseEvent) => void
}

/** Alert price drawn over the chart; drag the label or use the arrow keys to move it. */
function AlertLine({ price, range: [bottom, top], onPriceChange, onRemove }: AlertLineProps) {
  const lineRef = React.useRef<HTMLDivElement>(null)
  // While dragged the line follows the pointer on its own; the price is saved once, on release
  const [draft, setDraft] = React.useState<number | null>(null)
  const shown = draft ?? price
  const step = (top - bottom) / 200
  const clamp = (value: number) => Number(Math.min(top - step, Math.max(bottom + step, value)).toFixed(2))

  return (
    <div
      ref={lineRef}
      className="absolute inset-x-0 flex h-0 items-center justify-end border-t border-dashed border-glaze-lemon-500"
      style={{ top: `${(((top - shown) / (top - bottom)) * 100).toFixed(2)}%` }}
    >
      <span className="pointer-events-auto flex items-center rounded-full bg-glaze-lemon-300 text-xs font-medium text-glaze-lemon-900">
        <button
          type="button"
          aria-label="删除提醒"
          onClick={onRemove}
          className="glaze-hit-area [--glaze-hit-size:32px] flex size-7 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
        >
          <XIcon size={12} weight="bold" />
        </button>
        <span
          role="slider"
          tabIndex={0}
          aria-label="提醒价格"
          aria-orientation="vertical"
          aria-valuemin={Number(bottom.toFixed(2))}
          aria-valuemax={Number(top.toFixed(2))}
          aria-valuenow={shown}
          className="cursor-ns-resize touch-none rounded-full py-1.5 pe-3 tabular-nums outline-none select-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          onPointerMove={(event) => {
            const plot = lineRef.current?.parentElement?.getBoundingClientRect()
            if (!plot || !event.currentTarget.hasPointerCapture(event.pointerId)) return
            setDraft(clamp(top - ((event.clientY - plot.top) / plot.height) * (top - bottom)))
          }}
          onPointerUp={(event) => {
            if (draft === null) return
            setDraft(null)
            onPriceChange(draft, createChangeEventDetails('drag', event))
          }}
          onPointerCancel={() => setDraft(null)}
          onKeyDown={(event) => {
            const by = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[event.key]
            if (!by) return
            event.preventDefault()
            onPriceChange(clamp(price + by), createChangeEventDetails('keyboard', event))
          }}
        >
          {shown.toFixed(2)}
        </span>
      </span>
    </div>
  )
}
