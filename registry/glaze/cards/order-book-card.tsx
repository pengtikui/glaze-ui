import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import {
  SEMANTIC_TOKENS,
  TILE_THEMES,
  TREND_HUES,
  TREND_STATUS,
  alpha,
  type TileTone,
} from '@/lib/tokens'

export interface OrderBookLevel {
  price: number
  size: number
}

export interface OrderBookCardProps extends CardTileProps {
  /** Ticker / stock code shown in the header (e.g. `600519`). */
  symbol: string
  /** Latest traded price, shown between the sell and buy sides */
  lastPrice: number
  /** Signed percentage change of the last price (e.g. `1.24` → `+1.24%`). */
  changePct: number
  /** Sell side levels in any order; the lowest `levels` prices are displayed. */
  asks: OrderBookLevel[]
  /** Buy side levels in any order; the highest `levels` prices are displayed. */
  bids: OrderBookLevel[]
  /** Decimal places for prices and the spread (default 2). */
  precision?: number
  /** Number of levels per side (default 5). */
  levels?: number
  /** Card heading (defaults to "Order book" in Chinese). */
  title?: string
  /** Unit appended to the size column heading (defaults to "lots" in Chinese). */
  sizeUnit?: string
  /** Card background */
  tone?: TileTone
}

function formatSize(size: number) {
  if (size >= 1e8) return `${(size / 1e8).toFixed(2)}亿`
  if (size >= 1e4) return `${(size / 1e4).toFixed(1)}万`
  return size.toLocaleString('en-US')
}

export function OrderBookCard({
  symbol,
  lastPrice,
  changePct,
  asks,
  bids,
  precision = 2,
  levels = 5,
  title = '买卖盘口',
  sizeUnit = '手',
  tone = 'white',
  size = 't',
  className,
  ...props
}: OrderBookCardProps) {
  const theme = TILE_THEMES[tone]

  // Best ask sits right above the centre row, best bid right below it.
  const askRows = [...asks].sort((a, b) => a.price - b.price).slice(0, levels).reverse()
  const bidRows = [...bids].sort((a, b) => b.price - a.price).slice(0, levels)
  const maxSize = Math.max(1, ...askRows.map((r) => r.size), ...bidRows.map((r) => r.size))

  const bestAsk = askRows[askRows.length - 1]?.price
  const bestBid = bidRows[0]?.price
  const spread = bestAsk !== undefined && bestBid !== undefined ? bestAsk - bestBid : undefined
  const spreadPct =
    spread !== undefined && bestAsk !== undefined && bestBid !== undefined && bestAsk + bestBid > 0
      ? (spread / ((bestAsk + bestBid) / 2)) * 100
      : undefined

  const status = TREND_STATUS[changePct > 0 ? 'up' : changePct < 0 ? 'down' : 'flat']
  const token = SEMANTIC_TOKENS[status]
  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]
  const lastInk = changePct > 0 ? upInk : changePct < 0 ? downInk : theme.ink
  const barPct = theme.dark ? 30 : 18

  const renderRows = (rows: OrderBookLevel[], side: 'ask' | 'bid') =>
    rows.map((row, i) => {
      const level = side === 'ask' ? rows.length - i : i + 1
      // Bids share the rising colour and asks the falling one.
      const color = side === 'ask' ? TREND_HUES.down[500] : TREND_HUES.up[500]
      return (
        <div
          key={`${side}-${i}-${row.price}`}
          className="relative flex min-h-5.5 flex-1 items-center gap-2 overflow-hidden rounded-thumb px-1.5 text-xs"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-0 rounded-thumb transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              width: `${Math.max(2, (row.size / maxSize) * 100)}%`,
              backgroundColor: alpha(color, barPct),
            }}
          />
          <span className="relative w-6 shrink-0 text-xs" style={{ color: theme.soft }}>
            {side === 'ask' ? '卖' : '买'}
            {level}
          </span>
          <span
            className="relative min-w-0 flex-1 truncate font-glaze-mono font-semibold tabular-nums"
            style={{ color: side === 'ask' ? downInk : upInk }}
          >
            {row.price.toFixed(precision)}
          </span>
          <span className="relative shrink-0 font-glaze-mono tabular-nums">
            {formatSize(row.size)}
          </span>
        </div>
      )
    })

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-2.5', className)} data-slot="order-book-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        <span
          className="shrink-0 font-glaze-mono text-xs font-medium"
          style={{ color: theme.soft }}
        >
          {symbol}
        </span>
      </div>

      <div
        className="flex items-center justify-between px-1.5 text-xs"
        style={{ color: theme.soft }}
      >
        <span>档位 · 价格</span>
        <span>数量（{sizeUnit}）</span>
      </div>

      <div className="flex flex-1 flex-col gap-0.5" role="group" aria-label="卖盘">
        {renderRows(askRows, 'ask')}
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-control px-3 py-2"
        style={{
          backgroundColor: theme.dark
            ? alpha(theme.ink, 8)
            : theme.id === 'white'
              ? 'var(--glaze-n25)'
              : alpha(theme.ink, 6),
        }}
      >
        <div className="flex items-baseline gap-2">
          <span
            className="font-glaze-display text-xl leading-7 font-semibold tracking-tight tabular-nums"
            style={{ color: lastInk }}
          >
            {lastPrice.toFixed(precision)}
          </span>
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums"
            style={{
              backgroundColor: theme.dark ? alpha(theme.ink, 14) : token.pillBg,
              color: theme.dark ? lastInk : token.ink,
            }}
          >
            {changePct > 0 ? '+' : ''}
            {changePct.toFixed(2)}%
          </span>
        </div>
        {spread !== undefined && (
          <div className="shrink-0 text-right text-xs leading-4" style={{ color: theme.soft }}>
            <div>价差</div>
            <div className="font-glaze-mono font-semibold tabular-nums" style={{ color: theme.ink }}>
              {spread.toFixed(precision)}
              {spreadPct !== undefined && (
                <span className="ml-1 font-normal" style={{ color: theme.soft }}>
                  {spreadPct.toFixed(2)}%
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-0.5" role="group" aria-label="买盘">
        {renderRows(bidRows, 'bid')}
      </div>
    </Tile>
  )
}
