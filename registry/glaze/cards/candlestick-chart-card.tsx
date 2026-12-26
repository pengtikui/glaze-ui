import * as React from 'react'
import { cn } from 'cn'
import { EmptyState, EmptyStateDescription } from '@/components/ui/empty-state'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  SEMANTIC_TOKENS,
  TILE_THEMES,
  TREND_HUES,
  TREND_STATUS,
  alpha,
  type TileTone,
} from '@/lib/tokens'

export interface Candle {
  /** Category label of the candle (date / time), shown on the axis and while hovering. */
  t: string
  o: number
  h: number
  l: number
  c: number
  /** Traded volume, drawn in the strip below the candles. */
  v: number
}

export interface CandlestickPeriod {
  id: string
  /** Label of the period tab, e.g. `1D`. */
  label: string
  candles: Candle[]
}

export interface CandlestickChartCardProps extends CardTileProps {
  /** Ticker code shown next to the name */
  symbol: string
  /** Name of the instrument */
  name: string
  /** One entry per switchable period (daily / weekly / monthly K-line …). */
  periods: CandlestickPeriod[]
  /** Id of the initially selected period (defaults to the first one). */
  defaultPeriod?: string
  /** Decimal places for prices (default 2). */
  precision?: number
  /** Called with the period id when the user switches period */
  onPeriodChange?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

// Plot geometry in viewBox units (the SVG is stretched with preserveAspectRatio="none").
const VIEW_H = 100
const PRICE_TOP = 4
const PRICE_BOTTOM = 70
const VOLUME_TOP = 78
const BODY_RATIO = 0.64
const GRID_STEPS = 4
const UP = TREND_HUES.up[500]
const DOWN = TREND_HUES.down[500]

function formatVolume(v: number) {
  if (v >= 1e8) return `${(v / 1e8).toFixed(2)}亿`
  if (v >= 1e4) return `${(v / 1e4).toFixed(2)}万`
  return v.toLocaleString('en-US')
}

export function CandlestickChartCard({
  symbol,
  name,
  periods,
  defaultPeriod,
  precision = 2,
  onPeriodChange,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: CandlestickChartCardProps) {
  const theme = TILE_THEMES[tone]
  const [periodId, setPeriodId] = React.useState(defaultPeriod ?? periods[0]?.id ?? '')
  const [hovered, setHovered] = React.useState<number | null>(null)

  const period = periods.find((p) => p.id === periodId) ?? periods[0]
  const candles = period?.candles ?? []
  const count = candles.length

  const plot = React.useMemo(() => {
    if (candles.length === 0) return null
    let lo = Infinity
    let hi = -Infinity
    let maxVolume = 0
    for (const k of candles) {
      if (k.l < lo) lo = k.l
      if (k.h > hi) hi = k.h
      if (k.v > maxVolume) maxVolume = k.v
    }
    const pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.01 || 1
    const top = hi + pad
    const bottom = lo - pad
    const priceY = (p: number) =>
      PRICE_TOP + ((top - p) / (top - bottom)) * (PRICE_BOTTOM - PRICE_TOP)
    const volumeH = (v: number) =>
      maxVolume > 0 ? Math.max(0.6, (v / maxVolume) * (VIEW_H - VOLUME_TOP)) : 0

    const ma5 = candles.map((_, i) => {
      if (i < 4) return null
      let sum = 0
      for (let j = i - 4; j <= i; j++) sum += candles[j].c
      return sum / 5
    })
    const maPoints = ma5
      .map((m, i) => (m === null ? null : `${i + 0.5},${priceY(m).toFixed(3)}`))
      .filter((p): p is string => p !== null)
      .join(' ')

    const grid = Array.from({ length: GRID_STEPS }, (_, i) => {
      const price = top - ((top - bottom) * i) / (GRID_STEPS - 1)
      return { price, y: priceY(price) }
    })

    return { priceY, volumeH, ma5, maPoints, grid }
  }, [candles])

  const activeIndex = hovered !== null && hovered < count ? hovered : count - 1
  const active = count > 0 ? candles[activeIndex] : undefined
  const prevClose = active ? (candles[activeIndex - 1]?.c ?? active.o) : 0
  const change = active ? active.c - prevClose : 0
  const changePct = prevClose !== 0 ? (change / prevClose) * 100 : 0
  const activeMa = plot?.ma5[activeIndex] ?? null

  const status = TREND_STATUS[change > 0 ? 'up' : change < 0 ? 'down' : 'flat']
  const token = SEMANTIC_TOKENS[status]
  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]
  const changeInk = change > 0 ? upInk : change < 0 ? downInk : theme.ink
  const gridColor = theme.dark
    ? alpha(theme.ink, 12)
    : theme.id === 'white'
      ? 'var(--glaze-n150)'
      : theme.divider
  const guideColor = theme.dark ? alpha(theme.ink, 40) : alpha(theme.ink, 35)
  const bandColor = theme.dark ? alpha(theme.ink, 8) : alpha(theme.ink, 5)

  const fmt = (n: number) =>
    n.toLocaleString('en-US', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    })
  const sign = change > 0 ? '+' : ''

  const handlePeriodChange = (id: string) => {
    setPeriodId(id)
    setHovered(null)
    onPeriodChange?.(id)
  }

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (count === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const idx = Math.floor(((e.clientX - rect.left) / rect.width) * count)
    setHovered(Math.min(count - 1, Math.max(0, idx)))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (count === 0) return
    const current = hovered ?? count - 1
    let next: number | null = null
    if (e.key === 'ArrowLeft') next = Math.max(0, current - 1)
    else if (e.key === 'ArrowRight') next = Math.min(count - 1, current + 1)
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = count - 1
    else if (e.key === 'Escape') {
      setHovered(null)
      return
    }
    if (next !== null) {
      e.preventDefault()
      setHovered(next)
    }
  }

  const stats: { label: string; value: string; color?: string }[] = active
    ? [
        { label: '开', value: fmt(active.o) },
        { label: '高', value: fmt(active.h), color: upInk },
        { label: '低', value: fmt(active.l), color: downInk },
        { label: '量', value: formatVolume(active.v) },
      ]
    : []

  const hoverLeft = hovered !== null && count > 0 ? ((hovered + 0.5) / count) * 100 : 0
  const hoverShift =
    hoverLeft < 14 ? 'translateX(0)' : hoverLeft > 86 ? 'translateX(-100%)' : 'translateX(-50%)'
  const axisLabels =
    count > 2
      ? [candles[0].t, candles[Math.floor((count - 1) / 2)].t, candles[count - 1].t]
      : candles.map((k) => k.t)

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="candlestick-chart-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="truncate font-glaze-display text-xl font-semibold">{name}</span>
          <span
            className="shrink-0 font-glaze-mono text-xs font-medium"
            style={{ color: theme.soft }}
          >
            {symbol}
          </span>
        </div>
        {periods.length > 1 && (
          <SegmentedControl
            size="sm"
            dark={theme.dark}
            aria-label="K 线周期"
            value={period?.id ?? ''}
            onValueChange={handlePeriodChange}
            options={periods.map((p) => ({ value: p.id, label: p.label }))}
          />
        )}
      </div>

      {active && plot ? (
        <>
          <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span
                  className="font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums"
                  style={{ color: changeInk }}
                >
                  {fmt(active.c)}
                </span>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums"
                  style={{
                    backgroundColor: theme.dark ? alpha(theme.ink, 14) : token.pillBg,
                    color: theme.dark ? changeInk : token.ink,
                  }}
                >
                  {sign}
                  {changePct.toFixed(2)}%
                </span>
              </div>
              <div
                className="mt-0.5 flex items-center gap-1.5 text-xs whitespace-nowrap"
                style={{ color: theme.soft }}
              >
                <span>{active.t} 收</span>
                <span className="font-semibold tabular-nums" style={{ color: changeInk }}>
                  {sign}
                  {fmt(change)}
                </span>
                <span
                  aria-hidden="true"
                  className="ms-1 inline-block h-0.5 w-3 rounded-full"
                  style={{ backgroundColor: theme.accent }}
                />
                <span className="tabular-nums">MA5 {activeMa === null ? '—' : fmt(activeMa)}</span>
              </div>
            </div>
            <dl className="m-0 flex gap-x-4 text-end">
              {stats.map((s) => (
                <div key={s.label} className="min-w-0">
                  <dt className="text-xs leading-4" style={{ color: theme.soft }}>
                    {s.label}
                  </dt>
                  <dd
                    className="m-0 font-glaze-mono text-xs leading-5 font-medium whitespace-nowrap tabular-nums"
                    style={{ color: s.color ?? theme.ink }}
                  >
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div dir="ltr" className="relative min-h-50 flex-1">
            <div
              role="img"
              tabIndex={0}
              aria-label={`${name} ${period?.label ?? ''} K 线图，${active.t} 收盘 ${fmt(active.c)}，涨跌幅 ${sign}${changePct.toFixed(2)}%`}
              className="absolute inset-y-0 right-13 left-0 cursor-crosshair touch-pan-y rounded-thumb outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
              onPointerMove={handlePointer}
              onPointerDown={handlePointer}
              onPointerLeave={() => setHovered(null)}
              onKeyDown={handleKeyDown}
              onBlur={() => setHovered(null)}
            >
              <svg
                aria-hidden="true"
                className="block h-full w-full"
                viewBox={`0 0 ${count} ${VIEW_H}`}
                preserveAspectRatio="none"
              >
                {plot.grid.map((g) => (
                  <line
                    key={g.y}
                    x1={0}
                    x2={count}
                    y1={g.y}
                    y2={g.y}
                    strokeWidth={1}
                    strokeDasharray="3 4"
                    vectorEffect="non-scaling-stroke"
                    style={{ stroke: gridColor }}
                  />
                ))}
                <line
                  x1={0}
                  x2={count}
                  y1={VIEW_H}
                  y2={VIEW_H}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  style={{ stroke: gridColor }}
                />

                {hovered !== null && hovered < count && (
                  <rect x={hovered} y={0} width={1} height={VIEW_H} style={{ fill: bandColor }} />
                )}

                {candles.map((k, i) => {
                  const color = k.c >= k.o ? UP : DOWN
                  const bodyTop = plot.priceY(Math.max(k.o, k.c))
                  const bodyBottom = plot.priceY(Math.min(k.o, k.c))
                  const volume = plot.volumeH(k.v)
                  const x = i + (1 - BODY_RATIO) / 2
                  return (
                    <g key={`${k.t}-${i}`}>
                      <line
                        x1={i + 0.5}
                        x2={i + 0.5}
                        y1={plot.priceY(k.h)}
                        y2={plot.priceY(k.l)}
                        strokeWidth={1.2}
                        vectorEffect="non-scaling-stroke"
                        style={{ stroke: color }}
                      />
                      <rect
                        x={x}
                        y={bodyTop}
                        width={BODY_RATIO}
                        height={Math.max(0.5, bodyBottom - bodyTop)}
                        style={{ fill: color }}
                      />
                      <rect
                        x={x}
                        y={VIEW_H - volume}
                        width={BODY_RATIO}
                        height={volume}
                        fillOpacity={hovered === i ? 0.9 : 0.42}
                        style={{ fill: color }}
                      />
                    </g>
                  )
                })}

                {plot.maPoints && (
                  <polyline
                    points={plot.maPoints}
                    fill="none"
                    strokeWidth={1.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ stroke: theme.accent }}
                  />
                )}

                {hovered !== null && hovered < count && (
                  <line
                    x1={hovered + 0.5}
                    x2={hovered + 0.5}
                    y1={0}
                    y2={VIEW_H}
                    strokeWidth={1}
                    strokeDasharray="3 3"
                    vectorEffect="non-scaling-stroke"
                    style={{ stroke: guideColor }}
                  />
                )}
              </svg>

              {hovered !== null && hovered < count && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums"
                  style={{
                    left: `${hoverLeft}%`,
                    transform: hoverShift,
                    backgroundColor: theme.ink,
                    color: theme.dark ? theme.bg : theme.onInk,
                  }}
                >
                  {candles[hovered].t}
                </span>
              )}
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12">
              {plot.grid.map((g) => (
                <span
                  key={g.y}
                  className="absolute right-0 -translate-y-1/2 font-glaze-mono text-xs leading-4 whitespace-nowrap tabular-nums"
                  style={{ top: `${g.y}%`, color: theme.soft }}
                >
                  {fmt(g.price)}
                </span>
              ))}
              <span
                className="absolute right-0 bottom-0 text-xs leading-4 whitespace-nowrap"
                style={{ color: theme.soft }}
              >
                成交量
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            dir="ltr"
            className="flex justify-between gap-2 pr-13 text-xs leading-4 whitespace-nowrap tabular-nums"
            style={{ color: theme.soft }}
          >
            {axisLabels.map((label, i) => (
              <span key={`${label}-${i}`}>{label}</span>
            ))}
          </div>
        </>
      ) : (
        <EmptyState size="sm" className="flex-1">
          <EmptyStateDescription>暂无行情数据</EmptyStateDescription>
        </EmptyState>
      )}
    </Tile>
  )
}
