import { BarChart } from '@/components/ui/bar-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/** Deterministic random walk, so the server and the browser render the same candles */
const CANDLES = Array.from({ length: 44 }, (_, i) => i).reduce<CandlestickPoint[]>((list, i) => {
  const open = list.length ? list[list.length - 1]!.close : 182
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  list.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  return list
}, [])

/** Net money flow of each candle, following the direction of its price */
const FLOW_DATA = CANDLES.map((c, i) => ({
  time: c.time,
  flow: Math.round((c.close - c.open) * 320 + (((i * 31) % 9) - 4) * 40),
}))

const CANDLES_CODE = `// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: \`\${date.getUTCMonth() + 1}/\${date.getUTCDate()}\`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}`

const FLOWS_CODE = `// Net money flow of each candle, following the direction of its price
const flows = data.map((c, i) => ({
  time: c.time,
  flow: Math.round((c.close - c.open) * 320 + (((i * 31) % 9) - 4) * 40),
}))`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <CandlestickChart data={CANDLES} averages={[{ period: 5 }, { period: 10 }]} />
    ),
    code: `import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

${CANDLES_CODE}

export function Example() {
  return (
    <CandlestickChart data={data} averages={[{ period: 5 }, { period: 10 }]} />
  )
}`,
  },
  examples: [
    {
      id: 'brush-and-lines',
      title: '范围滑块与价格线',
      align: 'start',
      render: () => (
        <CandlestickChart
          className="h-80"
          data={CANDLES}
          brush={{ startIndex: 14 }}
          annotations={[{ y: 196, label: '成本价', hue: 'accent' }]}
        />
      ),
      code: `import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

${CANDLES_CODE}

export function Example() {
  return (
    <CandlestickChart
      className="h-80"
      data={data}
      brush={{ startIndex: 14 }}
      annotations={[{ y: 196, label: '成本价', hue: 'accent' }]}
    />
  )
}`,
    },
    {
      id: 'colors-and-zoom',
      title: '涨跌颜色与框选缩放',
      description: '默认红涨绿跌，用 upHue 和 downHue 改成绿涨红跌。',
      align: 'start',
      render: () => (
        <CandlestickChart data={CANDLES} upHue="mint" downHue="coral" showVolume={false} zoomable />
      ),
      code: `import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

${CANDLES_CODE}

export function Example() {
  return (
    <CandlestickChart data={data} upHue="mint" downHue="coral" showVolume={false} zoomable />
  )
}`,
    },
    {
      id: 'dark-candles',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <CandlestickChart tone="ink" data={CANDLES} averages={[{ period: 10, hue: 'lemon' }]} />
      ),
      code: `import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

${CANDLES_CODE}

export function Example() {
  return (
    <CandlestickChart tone="ink" data={data} averages={[{ period: 10, hue: 'lemon' }]} />
  )
}`,
    },
    {
      id: 'sync',
      title: '多图联动',
      description: 'syncId 相同的图表共用悬停位置。',
      align: 'start',
      render: () => (
        <div className="flex w-full flex-col gap-3">
          <CandlestickChart data={CANDLES} className="h-60" syncId="stock" showVolume={false} showXAxis={false} yAxisWidth={56} />
          <BarChart
            data={FLOW_DATA}
            xKey="time"
            className="h-36"
            syncId="stock"
            showYAxis
            yAxisWidth={56}
            yAxisProps={{ orientation: 'right' }}
            margin={{ right: 4 }}
            annotations={[{ y: 0 }]}
            series={[{ dataKey: 'flow', label: '主力净流入', unit: '万', hue: 'coral', negativeHue: 'mint' }]}
          />
        </div>
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

${CANDLES_CODE}

${FLOWS_CODE}

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <CandlestickChart data={data} className="h-60" syncId="stock" showVolume={false} showXAxis={false} yAxisWidth={56} />
      <BarChart
        data={flows}
        xKey="time"
        className="h-36"
        syncId="stock"
        showYAxis
        yAxisWidth={56}
        yAxisProps={{ orientation: 'right' }}
        margin={{ right: 4 }}
        annotations={[{ y: 0 }]}
        series={[{ dataKey: 'flow', label: '主力净流入', unit: '万', hue: 'coral', negativeHue: 'mint' }]}
      />
    </div>
  )
}`,
    },
  ],
}

export default demo
