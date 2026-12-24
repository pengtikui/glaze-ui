import * as React from 'react'
import { LineChart } from '@/components/ui/line-chart'
import {
  TRAFFIC_DATA,
  TRAFFIC_DATA_CODE,
  LOAD_DATA,
  LOAD_DATA_CODE,
  TRIAL_DATA,
  TRIAL_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/** Uneven sampling: a time scale keeps the real distances */
const GROWTH_DATA = [
  { at: Date.UTC(2026, 0, 5), users: 120 },
  { at: Date.UTC(2026, 0, 12), users: 310 },
  { at: Date.UTC(2026, 1, 2), users: 940 },
  { at: Date.UTC(2026, 2, 16), users: 4200 },
  { at: Date.UTC(2026, 3, 1), users: 9800 },
  { at: Date.UTC(2026, 5, 20), users: 68000 },
]

function SelectablePointDemo() {
  const [index, setIndex] = React.useState(2)
  const row = TRAFFIC_DATA[index]!
  return (
    <LineChart
      data={TRAFFIC_DATA}
      xKey="month"
      showDots
      margin={{ top: 28, right: 36, left: 36 }}
      markers={[{ x: row.month, y: row.inbound, label: `${row.inbound} MB/s` }]}
      onPointClick={(_, next) => setIndex(next)}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}

const GROWTH_DATA_CODE = `// Uneven sampling: a time scale keeps the real distances
const data = [
  { at: Date.UTC(2026, 0, 5), users: 120 },
  { at: Date.UTC(2026, 0, 12), users: 310 },
  { at: Date.UTC(2026, 1, 2), users: 940 },
  { at: Date.UTC(2026, 2, 16), users: 4200 },
  { at: Date.UTC(2026, 3, 1), users: 9800 },
  { at: Date.UTC(2026, 5, 20), users: 68000 },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <LineChart
        data={TRAFFIC_DATA}
        xKey="month"
        showLegend
        referenceLine={{ y: 30, label: 'SLA 基线', color: 'var(--glaze-coral-500)' }}
        series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
      />
    ),
    code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[{ month: '1月', p95: 32 }, { month: '2月', p95: 29 }, { month: '3月', p95: 21 }]}
      xKey="month"
      referenceLine={{ y: 30, label: 'SLA 基线', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'multi-dashed',
      title: '虚线序列',
      align: 'start',
      render: () => (
        <LineChart
          data={TRAFFIC_DATA}
          xKey="month"
          showYAxis
          showLegend
          series={[
            { dataKey: 'p95', label: 'P95 延迟', unit: 'ms', showDots: true },
            { dataKey: 'target', label: 'SLA 目标', hue: 'coral', unit: 'ms', dashed: true },
          ]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      showLegend
      series={[
        { dataKey: 'p95', label: 'P95 延迟', unit: 'ms', showDots: true },
        { dataKey: 'target', label: 'SLA 目标', hue: 'coral', unit: 'ms', dashed: true },
      ]}
    />
  )
}`,
    },
    {
      id: 'forecast-and-annotations',
      title: '预测虚线与事件标注',
      description: '实线与 dashed 虚线拼接形成预测段，annotations 标出起点或版本发布日。',
      align: 'start',
      render: () => (
        <LineChart
          data={[
            { day: '10日', actual: 34 },
            { day: '15日', actual: 56 },
            { day: '20日', actual: 78, forecast: 78 },
            { day: '25日', forecast: 102 },
            { day: '30日', forecast: 124 },
          ]}
          xKey="day"
          showYAxis
          showLegend
          referenceLine={{ y: 100, label: '配额上限 100', color: 'var(--glaze-coral-500)' }}
          annotations={[{ x: '20日', label: '今日' }]}
          series={[
            { dataKey: 'actual', label: '实际用量', unit: '万次' },
            { dataKey: 'forecast', label: '预测趋势', unit: '万次', dashed: true },
          ]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[
        { day: '10日', actual: 34 },
        { day: '15日', actual: 56 },
        { day: '20日', actual: 78, forecast: 78 },
        { day: '25日', forecast: 102 },
        { day: '30日', forecast: 124 },
      ]}
      xKey="day"
      referenceLine={{ y: 100, label: '配额上限 100', color: 'var(--glaze-coral-500)' }}
      annotations={[{ x: '20日', label: '今日' }]}
      series={[
        { dataKey: 'actual', label: '实际用量' },
        { dataKey: 'forecast', label: '预测趋势', dashed: true },
      ]}
    />
  )
}`,
    },
    {
      id: 'step-curve-dark',
      title: '阶梯折线',
      align: 'start',
      surface: 'dark',
      render: () => (
        <LineChart
          data={TRAFFIC_DATA}
          xKey="month"
          className="h-50"
          tone="ink"
          curve="stepAfter"
          showYAxis
          series={[{ dataKey: 'inbound', label: '网关吞吐', unit: 'MB/s', strokeWidth: 2.5 }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      tone="ink"
      curve="stepAfter"
      showYAxis
      series={[{ dataKey: 'inbound', label: '网关吞吐' }]}
    />
  )
}`,
    },
    {
      id: 'null-gaps-and-format',
      title: '缺失断点与数值区间',
      description: 'connectNulls={false} 在空值处断开折线；yDomain 与 yTickFormatter 固定纵轴量程。',
      align: 'start',
      render: () => (
        <LineChart
          data={[
            { hour: '08:00', p95: 22 },
            { hour: '10:00', p95: 26 },
            { hour: '12:00', p95: null },
            { hour: '14:00', p95: 34 },
            { hour: '16:00', p95: 29 },
            { hour: '18:00', p95: 24 },
          ]}
          xKey="hour"
          connectNulls={false}
          showDots
          showYAxis
          yDomain={[0, 50]}
          yTickFormatter={(v) => `${v}ms`}
          valueFormatter={(v) => `${v} ms`}
          series={[{ dataKey: 'p95', label: '网关延迟' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[
        { hour: '08:00', p95: 22 },
        { hour: '10:00', p95: 26 },
        { hour: '12:00', p95: null },
        { hour: '14:00', p95: 34 },
        { hour: '16:00', p95: 29 },
      ]}
      xKey="hour"
      connectNulls={false}
      showDots
      showYAxis
      yDomain={[0, 50]}
      yTickFormatter={(v) => \`\${v}ms\`}
      series={[{ dataKey: 'p95', label: '网关延迟' }]}
    />
  )
}`,
    },
    {
      id: 'brush',
      title: '范围滑块',
      description: '拖动两端改变显示范围，拖动中间平移。',
      align: 'start',
      render: () => (
        <LineChart
          data={LOAD_DATA}
          xKey="hour"
          className="h-68"
          showYAxis
          brush={{ startIndex: 12, endIndex: 36 }}
          series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="hour"
      className="h-68"
      showYAxis
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
    />
  )
}`,
    },
    {
      id: 'drag-zoom',
      title: '框选缩放',
      description: '在图上按住拖动选出一段，右上角的按钮恢复全部数据。',
      align: 'start',
      render: () => (
        <LineChart
          data={LOAD_DATA}
          xKey="hour"
          showYAxis
          zoomable
          series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
    },
    {
      id: 'sync',
      title: '多图联动',
      description: 'syncId 相同的图表共用悬停位置和滑块范围。',
      align: 'start',
      render: () => (
        <div className="flex w-full flex-col gap-3">
          <LineChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-36"
            syncId="gateway"
            showXAxis={false}
            showYAxis
            yAxisWidth={44}
            series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
          />
          <LineChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-48"
            syncId="gateway"
            showYAxis
            yAxisWidth={44}
            brush
            series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
          />
        </div>
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <LineChart
        data={data}
        xKey="hour"
        className="h-36"
        syncId="gateway"
        showXAxis={false}
        showYAxis
        yAxisWidth={44}
        series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
      />
      <LineChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="gateway"
        showYAxis
        yAxisWidth={44}
        brush
        series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
      />
    </div>
  )
}`,
    },
    {
      id: 'bands-and-markers',
      title: '区间与标记点',
      description: 'bands 画出目标区间或时间窗口，markers 标出单个点。',
      align: 'start',
      render: () => (
        <LineChart
          data={TRAFFIC_DATA}
          xKey="month"
          showYAxis
          bands={[
            { y1: 24, y2: 28, label: '目标区间', hue: 'mint' },
            { x1: '3月', x2: '4月', label: '扩容', hue: 'peach' },
          ]}
          markers={[{ x: '6月', y: 21, label: '最低' }]}
          yDomain={[10, 40]}
          series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      bands={[
        { y1: 24, y2: 28, label: '目标区间', hue: 'mint' },
        { x1: '3月', x2: '4月', label: '扩容', hue: 'peach' },
      ]}
      markers={[{ x: '6月', y: 21, label: '最低' }]}
      yDomain={[10, 40]}
      series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
    },
    {
      id: 'labels',
      title: '数值标签',
      align: 'start',
      render: () => (
        <LineChart
          data={TRAFFIC_DATA}
          xKey="month"
          showDots
          margin={{ top: 28 }}
          series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s', showLabels: true }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28 }}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s', showLabels: true }]}
    />
  )
}`,
    },
    {
      id: 'error-bars',
      title: '误差线',
      description: 'errorKey 指向误差字段，值是距离或 [下, 上]。',
      align: 'start',
      render: () => (
        <LineChart
          data={TRIAL_DATA}
          xKey="day"
          showDots
          showYAxis
          yDomain={[20, 80]}
          series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${TRIAL_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="day"
      showDots
      showYAxis
      yDomain={[20, 80]}
      series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
    />
  )
}`,
    },
    {
      id: 'time-and-log-axis',
      title: '时间轴、对数轴与轴标题',
      description: 'xAxisProps 和 yAxisProps 原样传给 Recharts 的坐标轴。',
      align: 'start',
      render: () => (
        <LineChart
          data={GROWTH_DATA}
          xKey="at"
          className="h-68"
          showDots
          showYAxis
          xTitle="注册时间"
          yTitle="累计用户"
          xAxisProps={{ type: 'number', scale: 'time', domain: ['dataMin', 'dataMax'] }}
          yAxisProps={{ scale: 'log', domain: [100, 100000], ticks: [100, 1000, 10000, 100000] }}
          xTickFormatter={(v) => `${new Date(Number(v)).getUTCMonth() + 1}月`}
          yTickFormatter={(v) => Number(v).toLocaleString('en-US')}
          labelFormatter={(v) => new Date(Number(v)).toISOString().slice(0, 10)}
          series={[{ dataKey: 'users', label: '用户', unit: '人' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

${GROWTH_DATA_CODE}

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="at"
      className="h-68"
      showDots
      showYAxis
      xTitle="注册时间"
      yTitle="累计用户"
      xAxisProps={{ type: 'number', scale: 'time', domain: ['dataMin', 'dataMax'] }}
      yAxisProps={{ scale: 'log', domain: [100, 100000], ticks: [100, 1000, 10000, 100000] }}
      xTickFormatter={(v) => \`\${new Date(Number(v)).getUTCMonth() + 1}月\`}
      yTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      labelFormatter={(v) => new Date(Number(v)).toISOString().slice(0, 10)}
      series={[{ dataKey: 'users', label: '用户', unit: '人' }]}
    />
  )
}`,
    },
    {
      id: 'selectable',
      title: '点击数据点',
      description: 'onPointClick 返回点中的那一行。',
      align: 'start',
      render: () => <SelectablePointDemo />,
      code: `import * as React from 'react'
import { LineChart } from '@/components/ui/line-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28, right: 36, left: 36 }}
      markers={[{ x: row.month, y: row.inbound, label: \`\${row.inbound} MB/s\` }]}
      onPointClick={(_, next) => setIndex(next)}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}`,
    },
  ],
}

export default demo
