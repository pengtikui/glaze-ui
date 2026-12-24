import { CandlestickChartCard } from '@/components/cards/candlestick-chart-card'
import type { CardPreview } from '@/docs/examples/types'

/** Deterministic OHLCV series: seeded LCG random walk scaled to end at `lastClose`, no Math.random. */
function makeFinanceCandles(
  seed: number,
  count: number,
  lastClose: number,
  volatility: number,
  baseVolume: number,
  stepDays: number,
  labelMode: 'day' | 'month',
) {
  let state = seed
  const rand = () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
  const pad = (n: number) => String(n).padStart(2, '0')
  const cursor = new Date(Date.UTC(2026, 11, 4))
  const labels: string[] = []
  for (let i = 0; i < count; i++) {
    labels.unshift(
      labelMode === 'month'
        ? `${cursor.getUTCFullYear()}-${pad(cursor.getUTCMonth() + 1)}`
        : `${pad(cursor.getUTCMonth() + 1)}-${pad(cursor.getUTCDate())}`,
    )
    if (labelMode === 'month') {
      cursor.setUTCMonth(cursor.getUTCMonth() - 1)
    } else {
      cursor.setUTCDate(cursor.getUTCDate() - stepDays)
      // Daily series skip weekends.
      while (stepDays === 1 && (cursor.getUTCDay() === 0 || cursor.getUTCDay() === 6)) {
        cursor.setUTCDate(cursor.getUTCDate() - 1)
      }
    }
  }

  let prevClose = 100
  const raw = labels.map((t) => {
    const o = prevClose * (1 + (rand() - 0.5) * volatility * 0.4)
    const move = (rand() - 0.46) * volatility * 2
    const c = o * (1 + move)
    const h = Math.max(o, c) * (1 + rand() * volatility * 0.6)
    const l = Math.min(o, c) * (1 - rand() * volatility * 0.6)
    const v = Math.round(baseVolume * (0.55 + rand() * 0.9 + Math.abs(move) * 18))
    prevClose = c
    return { t, o, h, l, c, v }
  })
  const k = lastClose / prevClose
  const round = (n: number) => Math.round(n * k * 100) / 100
  return raw.map((d) => ({ t: d.t, o: round(d.o), h: round(d.h), l: round(d.l), c: round(d.c), v: d.v }))
}

const FINANCE_CANDLE_PERIODS = [
  { id: 'day', label: '日K', candles: makeFinanceCandles(20261214, 40, 1688.2, 0.014, 32000, 1, 'day') },
  { id: 'week', label: '周K', candles: makeFinanceCandles(7723, 40, 1688.2, 0.03, 158000, 7, 'day') },
  { id: 'month', label: '月K', candles: makeFinanceCandles(4211, 40, 1688.2, 0.06, 642000, 30, 'month') },
]

const preview: CardPreview = () => (
  <CandlestickChartCard
    tone="white"
    symbol="600519"
    name="贵州茅台"
    periods={FINANCE_CANDLE_PERIODS}
    defaultPeriod="day"
  />
)

export default preview
