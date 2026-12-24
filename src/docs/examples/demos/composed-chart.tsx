import { ReferenceLine } from 'recharts'
import { ComposedChart } from '@/components/ui/composed-chart'
import {
  REVENUE_DATA,
  REVENUE_DATA_CODE,
  LOAD_DATA,
  LOAD_DATA_CODE,
  TRIAL_DATA,
  TRIAL_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const PARETO_DATA = [
  { reason: '物流延误', count: 86, prev: 74, share: 41 },
  { reason: '包装破损', count: 52, prev: 58, share: 66 },
  { reason: '尺码不符', count: 34, prev: 30, share: 82 },
  { reason: '描述不符', count: 22, prev: 26, share: 93 },
  { reason: '其他', count: 15, prev: 12, share: 100 },
]

const FORECAST_DATA = [
  { month: '1月', actual: 32, sample: 34 },
  { month: '2月', actual: 38, sample: 35 },
  { month: '3月', actual: 41, sample: 44 },
  { month: '4月', actual: 47, sample: 45, forecast: 47, range: [47, 47] },
  { month: '5月', forecast: 52, range: [47, 58] },
  { month: '6月', forecast: 57, range: [48, 66] },
  { month: '7月', forecast: 61, range: [49, 74] },
]

const PARETO_DATA_CODE = `const data = [
  { reason: '物流延误', count: 86, prev: 74, share: 41 },
  { reason: '包装破损', count: 52, prev: 58, share: 66 },
  { reason: '尺码不符', count: 34, prev: 30, share: 82 },
  { reason: '描述不符', count: 22, prev: 26, share: 93 },
  { reason: '其他', count: 15, prev: 12, share: 100 },
]`

const FORECAST_DATA_CODE = `const data = [
  { month: '1月', actual: 32, sample: 34 },
  { month: '2月', actual: 38, sample: 35 },
  { month: '3月', actual: 41, sample: 44 },
  { month: '4月', actual: 47, sample: 45, forecast: 47, range: [47, 47] },
  { month: '5月', forecast: 52, range: [47, 58] },
  { month: '6月', forecast: 57, range: [48, 66] },
  { month: '7月', forecast: 61, range: [49, 74] },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <ComposedChart
        data={REVENUE_DATA}
        xKey="quarter"
        className="h-65.5"
        showLegend
        series={[
          { dataKey: 'enterprise', type: 'bar', label: '企业订阅', unit: '万' },
          { dataKey: 'selfServe', type: 'bar', label: '自助版', unit: '万' },
          { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
        ]}
      />
    ),
    code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120, margin: 64 }]}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', type: 'bar', label: '自助版', unit: '万' },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'stacked-bar-area-line',
      title: '多类型组合',
      description: 'stackId 相同的柱子堆在一起；yAxisId 设为 right 的序列用右轴。',
      align: 'start',
      render: () => (
        <ComposedChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-65.5"
          showLegend
          series={[
            { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版', unit: '万' },
            { dataKey: 'forecast', type: 'line', label: '营收目标', dashed: true, unit: '万' },
            { dataKey: 'margin', type: 'area', label: '毛利率', yAxisId: 'right', unit: '%', fillOpacity: 0.14 },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅' },
        { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版' },
        { dataKey: 'forecast', type: 'line', label: '营收目标', dashed: true },
        { dataKey: 'margin', type: 'area', label: '毛利率', yAxisId: 'right' },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-composed',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <ComposedChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-63"
          tone="ink"
          showLegend
          series={[
            { dataKey: 'enterprise', type: 'bar', label: '企业营收', unit: '万' },
            { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      tone="ink"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业营收' },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right' },
      ]}
    />
  )
}`,
    },
    {
      id: 'dual-axis-format-and-ref',
      title: '双轴格式化与右轴参考线',
      description: 'leftYTickFormatter / rightYTickFormatter 分别格式化左右坐标轴，barSize 控制柱宽，children 可插右轴 ReferenceLine。',
      align: 'start',
      render: () => (
        <ComposedChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-65.5"
          curve="linear"
          showLegend
          leftYTickFormatter={(v) => `¥${v}万`}
          rightYTickFormatter={(v) => `${v}%`}
          valueFormatter={(v, name) => (name === '毛利率' ? `${v}%` : `¥${v} 万`)}
          series={[
            { dataKey: 'enterprise', type: 'bar', label: '企业营收', barSize: 28 },
            { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', strokeWidth: 2.5 },
          ]}
        >
          <ReferenceLine yAxisId="right" y={70} stroke="var(--glaze-mint-500)" strokeDasharray="4 4" />
        </ComposedChart>
      ),
      code: `import { ReferenceLine } from 'recharts'
import { ComposedChart } from '@/components/ui/composed-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      curve="linear"
      leftYTickFormatter={(v) => \`¥\${v}万\`}
      rightYTickFormatter={(v) => \`\${v}%\`}
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业营收', barSize: 28 },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right' },
      ]}
    >
      <ReferenceLine yAxisId="right" y={70} stroke="var(--glaze-mint-500)" strokeDasharray="4 4" />
    </ComposedChart>
  )
}`,
    },
    {
      id: 'forecast-band',
      title: '预测区间',
      description: '面积画区间，折线画走势，散点画实测值。',
      align: 'start',
      render: () => (
        <ComposedChart
          data={FORECAST_DATA}
          xKey="month"
          annotations={[{ x: '4月', label: '预测起点' }]}
          series={[
            { type: 'area', dataKey: 'range', label: '预测区间', unit: '万', strokeWidth: 0, pattern: 'diagonal', fillOpacity: 0.35 },
            { type: 'line', dataKey: 'actual', label: '实际', unit: '万', hue: 'accent' },
            { type: 'line', dataKey: 'forecast', label: '预测', unit: '万', hue: 'accent', dashed: true, showDots: false },
            { type: 'scatter', dataKey: 'sample', label: '抽样', unit: '万', hue: 'peach' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${FORECAST_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="month"
      annotations={[{ x: '4月', label: '预测起点' }]}
      series={[
        { type: 'area', dataKey: 'range', label: '预测区间', unit: '万', strokeWidth: 0, pattern: 'diagonal', fillOpacity: 0.35 },
        { type: 'line', dataKey: 'actual', label: '实际', unit: '万', hue: 'accent' },
        { type: 'line', dataKey: 'forecast', label: '预测', unit: '万', hue: 'accent', dashed: true, showDots: false },
        { type: 'scatter', dataKey: 'sample', label: '抽样', unit: '万', hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'pareto',
      title: '帕累托图',
      align: 'start',
      render: () => (
        <ComposedChart
          data={PARETO_DATA}
          xKey="reason"
          rightYTickFormatter={(v) => `${v}%`}
          rightYAxisProps={{ domain: [0, 100] }}
          series={[
            { type: 'bar', dataKey: 'count', label: '退货单', unit: '单', barSize: 32, showLabels: true },
            { type: 'line', dataKey: 'share', label: '累计占比', unit: '%', yAxisId: 'right', hue: 'peach' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${PARETO_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      rightYTickFormatter={(v) => \`\${v}%\`}
      rightYAxisProps={{ domain: [0, 100] }}
      series={[
        { type: 'bar', dataKey: 'count', label: '退货单', unit: '单', barSize: 32, showLabels: true },
        { type: 'line', dataKey: 'share', label: '累计占比', unit: '%', yAxisId: 'right', hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'horizontal',
      title: '横向',
      align: 'start',
      render: () => (
        <ComposedChart
          data={PARETO_DATA}
          xKey="reason"
          orientation="horizontal"
          series={[
            { type: 'bar', dataKey: 'count', label: '本月', unit: '单', barSize: 14 },
            { type: 'line', dataKey: 'prev', label: '上月', unit: '单', hue: 'peach' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${PARETO_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      orientation="horizontal"
      series={[
        { type: 'bar', dataKey: 'count', label: '本月', unit: '单', barSize: 14 },
        { type: 'line', dataKey: 'prev', label: '上月', unit: '单', hue: 'peach' },
      ]}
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
        <ComposedChart
          data={LOAD_DATA}
          xKey="hour"
          className="h-76"
          brush={{ startIndex: 12, endIndex: 36 }}
          series={[
            { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
            { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="hour"
      className="h-76"
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[
        { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
        { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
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
        <ComposedChart
          data={LOAD_DATA}
          xKey="hour"
          zoomable
          series={[
            { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
            { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="hour"
      zoomable
      series={[
        { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
        { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
    />
  )
}`,
    },
    {
      id: 'bands-and-titles',
      title: '区间、标记点与轴标题',
      description: 'yTitle 和 rightYTitle 分别设置左右坐标轴的标题。',
      align: 'start',
      render: () => (
        <ComposedChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-76"
          xTitle="季度"
          yTitle="营收（万元）"
          rightYTitle="毛利率（%）"
          bands={[{ x1: 'Q3', x2: 'Q4', label: '旺季', hue: 'peach' }]}
          markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
          yAxisProps={{ domain: [0, 500] }}
          rightYAxisProps={{ domain: [40, 80] }}
          series={[
            { type: 'bar', dataKey: 'enterprise', label: '企业订阅', unit: '万', barSize: 32 },
            { type: 'line', dataKey: 'margin', label: '毛利率', unit: '%', yAxisId: 'right', hue: 'aqua' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${REVENUE_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      className="h-76"
      xTitle="季度"
      yTitle="营收（万元）"
      rightYTitle="毛利率（%）"
      bands={[{ x1: 'Q3', x2: 'Q4', label: '旺季', hue: 'peach' }]}
      markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
      yAxisProps={{ domain: [0, 500] }}
      rightYAxisProps={{ domain: [40, 80] }}
      series={[
        { type: 'bar', dataKey: 'enterprise', label: '企业订阅', unit: '万', barSize: 32 },
        { type: 'line', dataKey: 'margin', label: '毛利率', unit: '%', yAxisId: 'right', hue: 'aqua' },
      ]}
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
        <ComposedChart
          data={TRIAL_DATA}
          xKey="day"
          series={[
            { type: 'bar', dataKey: 'score', label: '实验组', unit: '分', errorKey: 'error', barSize: 28 },
            { type: 'line', dataKey: 'control', label: '对照组', unit: '分', hue: 'peach' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

${TRIAL_DATA_CODE}

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="day"
      series={[
        { type: 'bar', dataKey: 'score', label: '实验组', unit: '分', errorKey: 'error', barSize: 28 },
        { type: 'line', dataKey: 'control', label: '对照组', unit: '分', hue: 'peach' },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
