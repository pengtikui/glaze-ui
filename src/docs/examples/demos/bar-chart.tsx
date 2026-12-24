import * as React from 'react'
import { BarChart } from '@/components/ui/bar-chart'
import {
  REVENUE_DATA,
  REVENUE_DATA_CODE,
  LOAD_DATA,
  LOAD_DATA_CODE,
  TRIAL_DATA,
  TRIAL_DATA_CODE,
  CASH_DATA,
  CASH_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const RANKING_DATA = [
  { region: '华东上海', qps: 4820 },
  { region: '华北北京', qps: 3960 },
  { region: '华南深圳', qps: 3410 },
  { region: '亚太新加坡', qps: 2780 },
  { region: '美西硅谷', qps: 2150 },
]

const POPULATION_DATA = [
  { age: '65+', male: -6, female: 8 },
  { age: '50–64', male: -11, female: 12 },
  { age: '35–49', male: -15, female: 14 },
  { age: '20–34', male: -13, female: 12 },
  { age: '0–19', male: -9, female: 8 },
]

const SCHEDULE_DATA = [
  { task: '需求评审', span: [0, 2] },
  { task: '接口开发', span: [2, 7] },
  { task: '前端联调', span: [5, 10] },
  { task: '灰度发布', span: [10, 12] },
]

function SelectableBarDemo() {
  const [index, setIndex] = React.useState(2)
  const row = REVENUE_DATA[index]!
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="flex items-baseline gap-2">
        <span className="font-glaze-display text-2xl font-semibold text-glaze-n900">{row.enterprise} 万</span>
        <span className="text-sm text-glaze-n600">{row.quarter}</span>
      </span>
      <BarChart
        data={REVENUE_DATA}
        xKey="quarter"
        className="h-48"
        highlightIndex={index}
        onPointClick={(_, next) => setIndex(next)}
        series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
      />
    </div>
  )
}

const RANKING_DATA_CODE = `const data = [
  { region: '华东上海', qps: 4820 },
  { region: '华北北京', qps: 3960 },
  { region: '华南深圳', qps: 3410 },
  { region: '亚太新加坡', qps: 2780 },
  { region: '美西硅谷', qps: 2150 },
]`

const POPULATION_DATA_CODE = `const data = [
  { age: '65+', male: -6, female: 8 },
  { age: '50–64', male: -11, female: 12 },
  { age: '35–49', male: -15, female: 14 },
  { age: '20–34', male: -13, female: 12 },
  { age: '0–19', male: -9, female: 8 },
]`

const SCHEDULE_DATA_CODE = `const data = [
  { task: '需求评审', span: [0, 2] },
  { task: '接口开发', span: [2, 7] },
  { task: '前端联调', span: [5, 10] },
  { task: '灰度发布', span: [10, 12] },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <BarChart
        data={REVENUE_DATA}
        xKey="quarter"
        showLegend
        series={[
          { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
          { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
        ]}
      />
    ),
    code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120 }, { quarter: 'Q2', enterprise: 285, selfServe: 148 }]}
      xKey="quarter"
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', label: '自助版', unit: '万' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'stacked-bars',
      title: '堆叠柱状图',
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          stacked
          showYAxis
          showLegend
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', label: '自助版', unit: '万' },
            { dataKey: 'addon', label: '增值包', unit: '万' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      stacked
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅' },
        { dataKey: 'selfServe', label: '自助版' },
        { dataKey: 'addon', label: '增值包' },
      ]}
    />
  )
}`,
    },
    {
      id: 'horizontal-highlight',
      title: '横向条形图',
      align: 'start',
      render: () => (
        <BarChart
          data={RANKING_DATA}
          xKey="region"
          orientation="horizontal"
          highlightIndex={0}
          showYAxis
          series={[{ dataKey: 'qps', label: '实时 QPS', unit: 'req/s' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[
        { region: '华东上海', qps: 4820 },
        { region: '华北北京', qps: 3960 },
        { region: '华南深圳', qps: 3410 },
      ]}
      xKey="region"
      orientation="horizontal"
      highlightIndex={0}
      showYAxis
      series={[{ dataKey: 'qps', label: '实时 QPS', unit: 'req/s' }]}
    />
  )
}`,
    },
    {
      id: 'highlight-key-and-reference',
      title: '条件高亮与目标参考线',
      description: 'highlightKey 按数据布尔字段高亮多根柱子，referenceLine 绘制目标基线。',
      align: 'start',
      render: () => (
        <BarChart
          data={[
            { quarter: 'Q1', enterprise: 240, exceeded: false },
            { quarter: 'Q2', enterprise: 285, exceeded: false },
            { quarter: 'Q3', enterprise: 332, exceeded: true },
            { quarter: 'Q4', enterprise: 396, exceeded: true },
          ]}
          xKey="quarter"
          highlightKey="exceeded"
          showYAxis
          yTickFormatter={(v) => `¥${v}万`}
          valueFormatter={(v) => `¥${v} 万`}
          referenceLine={{ value: 300, label: '目标 300万', color: 'var(--glaze-coral-500)' }}
          series={[{ dataKey: 'enterprise', label: '企业营收' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[
        { quarter: 'Q1', enterprise: 240, exceeded: false },
        { quarter: 'Q2', enterprise: 285, exceeded: false },
        { quarter: 'Q3', enterprise: 332, exceeded: true },
        { quarter: 'Q4', enterprise: 396, exceeded: true },
      ]}
      xKey="quarter"
      highlightKey="exceeded"
      showYAxis
      yTickFormatter={(v) => \`¥\${v}万\`}
      referenceLine={{ value: 300, label: '目标 300万', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'enterprise', label: '企业营收' }]}
    />
  )
}`,
    },
    {
      id: 'horizontal-stacked-dark',
      title: '横向堆叠与深色背景',
      description: 'orientation="horizontal" 结合 stacked 与 barSize，并支持深色 tone。',
      align: 'start',
      surface: 'dark',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          orientation="horizontal"
          stacked
          barSize={18}
          tone="ink"
          showYAxis
          showLegend
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', label: '自助版', unit: '万' },
            { dataKey: 'addon', label: '增值包', unit: '万' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      orientation="horizontal"
      stacked
      barSize={18}
      tone="ink"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅' },
        { dataKey: 'selfServe', label: '自助版' },
        { dataKey: 'addon', label: '增值包' },
      ]}
    />
  )
}`,
    },
    {
      id: 'labels-and-track',
      title: '数值标签与底轨',
      description: 'minPointSize 让很小的值也看得见。',
      align: 'start',
      render: () => (
        <BarChart
          data={RANKING_DATA}
          xKey="region"
          orientation="horizontal"
          showGrid={false}
          showXAxis={false}
          showYAxis
          showTrack
          barSize={18}
          minPointSize={4}
          series={[{ dataKey: 'qps', label: 'QPS', showLabels: true }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${RANKING_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="region"
      orientation="horizontal"
      showGrid={false}
      showXAxis={false}
      showYAxis
      showTrack
      barSize={18}
      minPointSize={4}
      series={[{ dataKey: 'qps', label: 'QPS', showLabels: true }]}
    />
  )
}`,
    },
    {
      id: 'percent-stacked',
      title: '百分比堆叠',
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          stacked="percent"
          showYAxis
          showLegend
          barSize={36}
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
            { dataKey: 'addon', label: '增购', unit: '万' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      stacked="percent"
      showYAxis
      showLegend
      barSize={36}
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
        { dataKey: 'addon', label: '增购', unit: '万' },
      ]}
    />
  )
}`,
    },
    {
      id: 'grouped-stacks',
      title: '分组堆叠',
      description: 'stackId 相同的序列叠成一根柱子，不同的并排。',
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          showYAxis
          showLegend
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万', stackId: 'actual' },
            { dataKey: 'selfServe', label: '自助专业版', unit: '万', stackId: 'actual', hue: 'aqua' },
            { dataKey: 'forecast', label: '目标', unit: '万', stackId: 'target', pattern: 'diagonal', color: 'var(--glaze-n400)' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万', stackId: 'actual' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万', stackId: 'actual', hue: 'aqua' },
        { dataKey: 'forecast', label: '目标', unit: '万', stackId: 'target', pattern: 'diagonal', color: 'var(--glaze-n400)' },
      ]}
    />
  )
}`,
    },
    {
      id: 'positive-negative',
      title: '正负值',
      align: 'start',
      render: () => (
        <BarChart
          data={CASH_DATA}
          xKey="month"
          showYAxis
          annotations={[{ y: 0 }]}
          series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${CASH_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="month"
      showYAxis
      annotations={[{ y: 0 }]}
      series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
    />
  )
}`,
    },
    {
      id: 'pyramid',
      title: '人口金字塔',
      description: 'stacked="sign" 把负值堆到零线另一侧。',
      align: 'start',
      render: () => (
        <BarChart
          data={POPULATION_DATA}
          xKey="age"
          orientation="horizontal"
          stacked="sign"
          showYAxis
          showLegend
          barCategoryGap="12%"
          xTickFormatter={(v) => `${Math.abs(Number(v))}%`}
          valueFormatter={(v) => `${Math.abs(Number(v))}%`}
          series={[
            { dataKey: 'male', label: '男' },
            { dataKey: 'female', label: '女', hue: 'peach' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${POPULATION_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="age"
      orientation="horizontal"
      stacked="sign"
      showYAxis
      showLegend
      barCategoryGap="12%"
      xTickFormatter={(v) => \`\${Math.abs(Number(v))}%\`}
      valueFormatter={(v) => \`\${Math.abs(Number(v))}%\`}
      series={[
        { dataKey: 'male', label: '男' },
        { dataKey: 'female', label: '女', hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'floating',
      title: '浮动条形',
      description: '字段值写成 [起, 止]，适合排期和区间。',
      align: 'start',
      render: () => (
        <BarChart
          data={SCHEDULE_DATA}
          xKey="task"
          orientation="horizontal"
          showYAxis
          barSize={20}
          xTickFormatter={(v) => `第 ${v} 天`}
          annotations={[{ x: 8, label: '今天', hue: 'coral' }]}
          series={[{ dataKey: 'span', label: '排期', unit: '天' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${SCHEDULE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="task"
      orientation="horizontal"
      showYAxis
      barSize={20}
      xTickFormatter={(v) => \`第 \${v} 天\`}
      annotations={[{ x: 8, label: '今天', hue: 'coral' }]}
      series={[{ dataKey: 'span', label: '排期', unit: '天' }]}
    />
  )
}`,
    },
    {
      id: 'error-bars',
      title: '误差线',
      align: 'start',
      render: () => (
        <BarChart
          data={TRIAL_DATA}
          xKey="day"
          showYAxis
          barSize={28}
          series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${TRIAL_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="day"
      showYAxis
      barSize={28}
      series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
    />
  )
}`,
    },
    {
      id: 'patterns',
      title: '图案填充',
      description: 'pattern 让序列不靠颜色也能区分。',
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          showYAxis
          showLegend
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万', pattern: 'diagonal' },
            { dataKey: 'selfServe', label: '自助专业版', unit: '万', pattern: 'dots', hue: 'aqua' },
            { dataKey: 'addon', label: '增购', unit: '万', pattern: 'crosshatch', hue: 'peach' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万', pattern: 'diagonal' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万', pattern: 'dots', hue: 'aqua' },
        { dataKey: 'addon', label: '增购', unit: '万', pattern: 'crosshatch', hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'selectable',
      title: '点击选中',
      description: 'onPointClick 返回点中的行和序号，highlightIndex 高亮它。',
      align: 'start',
      render: () => <SelectableBarDemo />,
      code: `import * as React from 'react'
import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="flex items-baseline gap-2">
        <span className="font-glaze-display text-2xl font-semibold text-glaze-n900">{row.enterprise} 万</span>
        <span className="text-sm text-glaze-n600">{row.quarter}</span>
      </span>
      <BarChart
        data={data}
        xKey="quarter"
        className="h-48"
        highlightIndex={index}
        onPointClick={(_, next) => setIndex(next)}
        series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
      />
    </div>
  )
}`,
    },
    {
      id: 'bands-and-markers',
      title: '区间、标记点与轴标题',
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-68"
          showYAxis
          barSize={36}
          valueDomain={[0, 500]}
          xTitle="季度"
          yTitle="营收（万元）"
          bands={[{ y1: 300, y2: 400, label: '目标区间', hue: 'mint' }]}
          markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
          series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      className="h-68"
      showYAxis
      barSize={36}
      valueDomain={[0, 500]}
      xTitle="季度"
      yTitle="营收（万元）"
      bands={[{ y1: 300, y2: 400, label: '目标区间', hue: 'mint' }]}
      markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
      series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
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
        <BarChart
          data={LOAD_DATA}
          xKey="hour"
          className="h-68"
          showYAxis
          brush={{ startIndex: 12, endIndex: 36 }}
          series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <BarChart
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
        <BarChart
          data={LOAD_DATA}
          xKey="hour"
          showYAxis
          zoomable
          series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
    },
  ],
}

export default demo
