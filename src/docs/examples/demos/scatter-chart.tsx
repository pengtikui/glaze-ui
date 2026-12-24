import * as React from 'react'
import { ReferenceLine } from 'recharts'
import { ScatterChart } from '@/components/ui/scatter-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const RISE_DATA = [
  { height: 158, weight: 52 }, { height: 162, weight: 56 }, { height: 165, weight: 61 },
  { height: 170, weight: 63 }, { height: 173, weight: 70 }, { height: 178, weight: 72 }, { height: 183, weight: 81 },
]

const FALL_DATA = [
  { height: 155, weight: 48 }, { height: 160, weight: 50 }, { height: 163, weight: 57 },
  { height: 168, weight: 58 }, { height: 171, weight: 62 }, { height: 175, weight: 68 },
]

const SKU_DATA = [
  { name: '保温杯', price: 89, sales: 820, pe: 6, se: 70 },
  { name: '露营灯', price: 169, sales: 640, pe: 12, se: 60 },
  { name: '折叠椅', price: 219, sales: 310, pe: 16, se: 45 },
  { name: '登山包', price: 399, sales: 420, pe: 24, se: 50 },
  { name: '睡袋', price: 329, sales: 160, pe: 20, se: 30 },
]

/** Feature adoption spans four orders of magnitude, which only a log scale spreads out */
const ADOPTION_DATA = [
  { name: '报表订阅', users: 320, retention: 62 },
  { name: '批量导入', users: 1800, retention: 48 },
  { name: '自动化', users: 5200, retention: 71 },
  { name: '移动端', users: 46000, retention: 39 },
  { name: '搜索', users: 380000, retention: 66 },
]

function SelectableScatterDemo() {
  const [picked, setPicked] = React.useState(SKU_DATA[3]!)
  return (
    <ScatterChart
      className="h-60"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      xUnit="元"
      yUnit="件"
      showLegend={false}
      xDomain={[0, 500]}
      xAxisProps={{ ticks: [0, 100, 200, 300, 400, 500] }}
      yDomain={[0, 1000]}
      markers={[{ x: picked.price, y: picked.sales, label: picked.name, hue: 'coral' }]}
      onPointClick={(row) => setPicked(row as typeof picked)}
      series={[{ name: '商品', data: SKU_DATA }]}
    />
  )
}

const HEIGHT_DATA_CODE = `const men = [
  { height: 158, weight: 52 },
  { height: 165, weight: 61 },
  { height: 170, weight: 63 },
  { height: 173, weight: 70 },
  { height: 178, weight: 72 },
  { height: 183, weight: 81 },
]

const women = [
  { height: 155, weight: 48 },
  { height: 160, weight: 50 },
  { height: 163, weight: 57 },
  { height: 168, weight: 58 },
  { height: 171, weight: 62 },
  { height: 175, weight: 68 },
]`

const SKU_DATA_CODE = `const products = [
  { name: '保温杯', price: 89, sales: 820, pe: 6, se: 70 },
  { name: '露营灯', price: 169, sales: 640, pe: 12, se: 60 },
  { name: '折叠椅', price: 219, sales: 310, pe: 16, se: 45 },
  { name: '登山包', price: 399, sales: 420, pe: 24, se: 50 },
  { name: '睡袋', price: 329, sales: 160, pe: 20, se: 30 },
]`

const ADOPTION_DATA_CODE = `// Feature adoption spans four orders of magnitude, which only a log scale spreads out
const data = [
  { name: '报表订阅', users: 320, retention: 62 },
  { name: '批量导入', users: 1800, retention: 48 },
  { name: '自动化', users: 5200, retention: 71 },
  { name: '移动端', users: 46000, retention: 39 },
  { name: '搜索', users: 380000, retention: 66 },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <ScatterChart
        xKey="latency"
        yKey="qps"
        zKey="size"
        xUnit="ms"
        yUnit="QPS"
        showLegend
        series={[
          {
            name: '主集群',
            data: [
              { latency: 14, qps: 1200, size: 180 },
              { latency: 22, qps: 2900, size: 310 },
              { latency: 31, qps: 4200, size: 360 },
            ],
          },
          {
            name: '灰度节点',
            data: [
              { latency: 11, qps: 1650, size: 190 },
              { latency: 19, qps: 3420, size: 320 },
            ],
          },
        ]}
      />
    ),
    code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: '主集群', data: [{ latency: 14, qps: 1200, size: 180 }] }]}
    />
  )
}`,
  },
  examples: [
    {
      id: '2d-correlation',
      title: '二维散点',
      description: '不传 zKey，所有点一样大。',
      align: 'start',
      render: () => (
        <ScatterChart
          className="h-60.5"
          xKey="cpu"
          yKey="temp"
          xUnit="%"
          yUnit="°C"
          showLegend
          series={[
            {
              name: '液冷机柜',
              data: [
                { cpu: 25, temp: 34 },
                { cpu: 45, temp: 41 },
                { cpu: 65, temp: 48 },
                { cpu: 85, temp: 54 },
              ],
            },
            {
              name: '风冷机柜',
              data: [
                { cpu: 25, temp: 42 },
                { cpu: 45, temp: 53 },
                { cpu: 65, temp: 66 },
                { cpu: 85, temp: 78 },
              ],
            },
          ]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="cpu"
      yKey="temp"
      xUnit="%"
      yUnit="°C"
      series={[
        { name: '液冷机柜', data: [{ cpu: 25, temp: 34 }, { cpu: 85, temp: 54 }] },
        { name: '风冷机柜', data: [{ cpu: 25, temp: 42 }, { cpu: 85, temp: 78 }] },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-scatter',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <ScatterChart
          className="h-60.5"
          tone="ink"
          xKey="latency"
          yKey="qps"
          xUnit="ms"
          yUnit="QPS"
          showLegend
          series={[
            {
              name: '华东边缘',
              data: [
                { latency: 10, qps: 2400 },
                { latency: 15, qps: 3600 },
                { latency: 21, qps: 4500 },
              ],
            },
            {
              name: '海外节点',
              data: [
                { latency: 28, qps: 1800 },
                { latency: 36, qps: 2600 },
              ],
            },
          ]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      tone="ink"
      xKey="latency"
      yKey="qps"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: '华东边缘', data: [{ latency: 10, qps: 2400 }] }]}
    />
  )
}`,
    },
    {
      id: 'quadrant-and-format',
      title: '四象限参考线与坐标标签',
      description: 'xLabel / yLabel 自定义提示字段名，zRange 调整气泡范围，children 可插 Recharts ReferenceLine 划分象限。',
      align: 'start',
      render: () => (
        <ScatterChart
          xKey="latency"
          yKey="qps"
          zKey="size"
          xLabel="平均延迟"
          yLabel="吞吐量"
          xUnit="ms"
          yUnit="QPS"
          zRange={[60, 400]}
          yTickFormatter={(v) => `${(Number(v) / 1000).toFixed(1)}k`}
          showLegend
          series={[
            {
              name: '核心集群',
              data: [
                { latency: 12, qps: 3800, size: 320 },
                { latency: 18, qps: 3100, size: 240 },
                { latency: 29, qps: 1900, size: 180 },
              ],
            },
            {
              name: '边缘节点',
              data: [
                { latency: 15, qps: 2200, size: 160 },
                { latency: 24, qps: 3500, size: 280 },
              ],
            },
          ]}
        >
          <ReferenceLine x={20} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
          <ReferenceLine y={2800} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
        </ScatterChart>
      ),
      code: `import { ReferenceLine } from 'recharts'
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xLabel="平均延迟"
      yLabel="吞吐量"
      xUnit="ms"
      yUnit="QPS"
      zRange={[60, 400]}
      yTickFormatter={(v) => \`\${(Number(v) / 1000).toFixed(1)}k\`}
      showLegend
      series={[
        {
          name: '核心集群',
          data: [
            { latency: 12, qps: 3800, size: 320 },
            { latency: 18, qps: 3100, size: 240 },
            { latency: 29, qps: 1900, size: 180 },
          ],
        },
        {
          name: '边缘节点',
          data: [
            { latency: 15, qps: 2200, size: 160 },
            { latency: 24, qps: 3500, size: 280 },
          ],
        },
      ]}
    >
      <ReferenceLine x={20} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
      <ReferenceLine y={2800} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
    </ScatterChart>
  )
}`,
    },
    {
      id: 'shapes-and-fit',
      title: '形状与拟合线',
      align: 'start',
      render: () => (
        <ScatterChart
          xKey="height"
          yKey="weight"
          xLabel="身高"
          yLabel="体重"
          xUnit="cm"
          yUnit="kg"
          xDomain={[150, 190]}
          yDomain={[40, 90]}
          series={[
            { name: '男', data: RISE_DATA, shape: 'triangle', line: 'fit' },
            { name: '女', data: FALL_DATA, shape: 'diamond', line: 'fit', hue: 'peach' },
          ]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

${HEIGHT_DATA_CODE}

export function Example() {
  return (
    <ScatterChart
      xKey="height"
      yKey="weight"
      xLabel="身高"
      yLabel="体重"
      xUnit="cm"
      yUnit="kg"
      xDomain={[150, 190]}
      yDomain={[40, 90]}
      series={[
        { name: '男', data: men, shape: 'triangle', line: 'fit' },
        { name: '女', data: women, shape: 'diamond', line: 'fit', hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'labels-and-errors',
      title: '点名称与误差线',
      align: 'start',
      render: () => (
        <ScatterChart
          className="h-68"
          xKey="price"
          yKey="sales"
          xLabel="单价"
          yLabel="月销量"
          labelKey="name"
          errorXKey="pe"
          errorYKey="se"
          showLegend={false}
          xDomain={[0, 480]}
          yDomain={[0, 1000]}
          annotations={[{ x: 240 }, { y: 500 }]}
          bands={[{ x1: 0, x2: 240, y1: 500, y2: 1000, label: '主推', hue: 'mint' }]}
          xTitle="单价（元）"
          yTitle="月销量（件）"
          series={[{ name: '商品', data: SKU_DATA }]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

${SKU_DATA_CODE}

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      labelKey="name"
      errorXKey="pe"
      errorYKey="se"
      showLegend={false}
      xDomain={[0, 480]}
      yDomain={[0, 1000]}
      annotations={[{ x: 240 }, { y: 500 }]}
      bands={[{ x1: 0, x2: 240, y1: 500, y2: 1000, label: '主推', hue: 'mint' }]}
      xTitle="单价（元）"
      yTitle="月销量（件）"
      series={[{ name: '商品', data: products }]}
    />
  )
}`,
    },
    {
      id: 'log-axis',
      title: '对数轴',
      description: '数值跨几个数量级时，用 xAxisProps 换成对数轴。',
      align: 'start',
      render: () => (
        <ScatterChart
          className="h-68"
          xKey="users"
          yKey="retention"
          xLabel="用户数"
          yLabel="次月留存"
          yUnit="%"
          labelKey="name"
          showLegend={false}
          xDomain={[100, 1000000]}
          yDomain={[0, 80]}
          xAxisProps={{ scale: 'log', ticks: [100, 1000, 10000, 100000, 1000000] }}
          xTickFormatter={(v) => Number(v).toLocaleString('en-US')}
          xTitle="用户数"
          yTitle="次月留存（%）"
          series={[{ name: '功能', data: ADOPTION_DATA }]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

${ADOPTION_DATA_CODE}

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="users"
      yKey="retention"
      xLabel="用户数"
      yLabel="次月留存"
      yUnit="%"
      labelKey="name"
      showLegend={false}
      xDomain={[100, 1000000]}
      yDomain={[0, 80]}
      xAxisProps={{ scale: 'log', ticks: [100, 1000, 10000, 100000, 1000000] }}
      xTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      xTitle="用户数"
      yTitle="次月留存（%）"
      series={[{ name: '功能', data }]}
    />
  )
}`,
    },
    {
      id: 'selectable',
      title: '点击数据点',
      description: 'onPointClick 返回点中的那一行，markers 标出它。',
      align: 'start',
      render: () => <SelectableScatterDemo />,
      code: `import * as React from 'react'
import { ScatterChart } from '@/components/ui/scatter-chart'

${SKU_DATA_CODE}

export function Example() {
  const [picked, setPicked] = React.useState(products[3]!)
  return (
    <ScatterChart
      className="h-60"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      xUnit="元"
      yUnit="件"
      showLegend={false}
      xDomain={[0, 500]}
      xAxisProps={{ ticks: [0, 100, 200, 300, 400, 500] }}
      yDomain={[0, 1000]}
      markers={[{ x: picked.price, y: picked.sales, label: picked.name, hue: 'coral' }]}
      onPointClick={(row) => setPicked(row as typeof picked)}
      series={[{ name: '商品', data: products }]}
    />
  )
}`,
    },
  ],
}

export default demo
