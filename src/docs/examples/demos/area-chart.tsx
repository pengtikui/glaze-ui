import { ReferenceArea } from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'
import {
  TRAFFIC_DATA,
  TRAFFIC_DATA_CODE,
  LOAD_DATA,
  LOAD_DATA_CODE,
  CASH_DATA,
  CASH_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const GAP_DATA = [
  { hour: '08:00', p95: 22 },
  { hour: '10:00', p95: 26 },
  { hour: '12:00', p95: null },
  { hour: '14:00', p95: 34 },
  { hour: '16:00', p95: 29 },
  { hour: '18:00', p95: 24 },
]

const TEMPERATURE_DATA = [
  { day: '周一', range: [18, 26], median: 22 },
  { day: '周二', range: [17, 27], median: 23 },
  { day: '周三', range: [19, 30], median: 25 },
  { day: '周四', range: [21, 31], median: 27 },
  { day: '周五', range: [20, 28], median: 24 },
  { day: '周六', range: [18, 25], median: 21 },
  { day: '周日', range: [16, 24], median: 20 },
]

const STREAM_DATA = [
  { week: 'W1', search: 40, social: 24, direct: 30, ads: 12 },
  { week: 'W2', search: 46, social: 38, direct: 28, ads: 18 },
  { week: 'W3', search: 52, social: 60, direct: 31, ads: 34 },
  { week: 'W4', search: 49, social: 48, direct: 36, ads: 46 },
  { week: 'W5', search: 58, social: 30, direct: 40, ads: 30 },
  { week: 'W6', search: 64, social: 26, direct: 38, ads: 16 },
]

const STREAM_SERIES = [
  { dataKey: 'search', label: '搜索' },
  { dataKey: 'social', label: '社交' },
  { dataKey: 'direct', label: '直接访问' },
  { dataKey: 'ads', label: '广告' },
]

const GAP_DATA_CODE = `const data = [
  { hour: '08:00', p95: 22 },
  { hour: '10:00', p95: 26 },
  { hour: '12:00', p95: null },
  { hour: '14:00', p95: 34 },
  { hour: '16:00', p95: 29 },
  { hour: '18:00', p95: 24 },
]`

const TEMPERATURE_DATA_CODE = `const data = [
  { day: '周一', range: [18, 26], median: 22 },
  { day: '周二', range: [17, 27], median: 23 },
  { day: '周三', range: [19, 30], median: 25 },
  { day: '周四', range: [21, 31], median: 27 },
  { day: '周五', range: [20, 28], median: 24 },
]`

const STREAM_DATA_CODE = `const data = [
  { week: 'W1', search: 40, social: 24, direct: 30, ads: 12 },
  { week: 'W2', search: 46, social: 38, direct: 28, ads: 18 },
  { week: 'W3', search: 52, social: 60, direct: 31, ads: 34 },
  { week: 'W4', search: 49, social: 48, direct: 36, ads: 46 },
  { week: 'W5', search: 58, social: 30, direct: 40, ads: 30 },
  { week: 'W6', search: 64, social: 26, direct: 38, ads: 16 },
]

const series = [
  { dataKey: 'search', label: '搜索' },
  { dataKey: 'social', label: '社交' },
  { dataKey: 'direct', label: '直接访问' },
  { dataKey: 'ads', label: '广告' },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <AreaChart
        data={TRAFFIC_DATA}
        xKey="month"
        showLegend
        series={[
          { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
          { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
        ]}
      />
    ),
    code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={[
        { month: '1月', inbound: 420, outbound: 260 },
        { month: '2月', inbound: 495, outbound: 310 },
        { month: '3月', inbound: 612, outbound: 380 },
      ]}
      xKey="month"
      showLegend
      series={[
        { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
        { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'stacked-area',
      title: '堆叠面积图',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          stacked
          showYAxis
          showLegend
          series={[
            { dataKey: 'inbound', label: '公网入站', unit: 'MB/s' },
            { dataKey: 'outbound', label: '专线回源', unit: 'MB/s' },
            { dataKey: 'cache', label: '边缘缓存', unit: 'MB/s' },
          ]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      stacked
      showYAxis
      showLegend
      series={[
        { dataKey: 'inbound', label: '公网入站' },
        { dataKey: 'outbound', label: '专线回源' },
        { dataKey: 'cache', label: '边缘缓存' },
      ]}
    />
  )
}`,
    },
    {
      id: 'curve-and-reference',
      title: '折线与参考线',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          className="h-52.5"
          curve="linear"
          showDots
          showYAxis
          referenceLine={{ y: 700, label: '扩容基线 700', color: 'var(--glaze-coral-500)' }}
          series={[{ dataKey: 'inbound', label: '峰值带宽', unit: 'MB/s' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      curve="linear"
      showDots
      showYAxis
      referenceLine={{ y: 700, label: '扩容基线 700', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'inbound', label: '峰值带宽', unit: 'MB/s' }]}
    />
  )
}`,
    },
    {
      id: 'annotations',
      title: '事件标注线',
      description: 'annotations 在横轴关键节点画竖向虚线，标注发布或访问节点。',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
          annotations={[{ x: '4月', label: 'v4.0 上线' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      series={[{ dataKey: 'inbound', label: '入站流量' }]}
      annotations={[{ x: '4月', label: 'v4.0 上线' }]}
    />
  )
}`,
    },
    {
      id: 'format-and-domain',
      title: '实色填充、虚线对比与坐标格式化',
      description: 'gradient={false} 关闭渐变；yDomain、yTickFormatter、valueFormatter 与 labelFormatter 定制坐标与提示。',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          gradient={false}
          showYAxis
          showLegend
          yDomain={[0, 1000]}
          yTickFormatter={(v) => `${v}M`}
          valueFormatter={(v) => `${v} MB/s`}
          labelFormatter={(label) => `2026 年 ${label}`}
          series={[
            { dataKey: 'inbound', label: '入站峰值', fillOpacity: 0.14 },
            { dataKey: 'outbound', label: '历史均值', dashed: true, fillOpacity: 0.06 },
          ]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      gradient={false}
      showYAxis
      showLegend
      yDomain={[0, 1000]}
      yTickFormatter={(v) => \`\${v}M\`}
      valueFormatter={(v) => \`\${v} MB/s\`}
      labelFormatter={(label) => \`2026 年 \${label}\`}
      series={[
        { dataKey: 'inbound', label: '入站峰值', fillOpacity: 0.14 },
        { dataKey: 'outbound', label: '历史均值', dashed: true, fillOpacity: 0.06 },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-and-reference-area',
      title: '深色背景与高亮区间插槽',
      description: 'tone="ink" 适配深色表面；通过 children 插入 Recharts ReferenceArea 高亮峰值区间。',
      align: 'start',
      surface: 'dark',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          tone="ink"
          showYAxis
          series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
        >
          <ReferenceArea x1="4月" x2="6月" fill="var(--glaze-accent-500)" fillOpacity={0.14} />
        </AreaChart>
      ),
      code: `import { ReferenceArea } from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      tone="ink"
      showYAxis
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    >
      <ReferenceArea x1="4月" x2="6月" fill="var(--glaze-accent-500)" fillOpacity={0.14} />
    </AreaChart>
  )
}`,
    },
    {
      id: 'percent',
      title: '百分比堆叠',
      description: '提示框同时显示数值和占比。',
      align: 'start',
      render: () => (
        <AreaChart
          data={STREAM_DATA}
          xKey="week"
          stacked="percent"
          gradient={false}
          showYAxis
          showLegend
          series={STREAM_SERIES.map((s) => ({ ...s, fillOpacity: 0.7 }))}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${STREAM_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="week"
      stacked="percent"
      gradient={false}
      showYAxis
      showLegend
      series={series.map((s) => ({ ...s, fillOpacity: 0.7 }))}
    />
  )
}`,
    },
    {
      id: 'stream',
      title: '河流图',
      description: 'stacked="stream" 让各层围绕中线展开。',
      align: 'start',
      render: () => (
        <AreaChart
          data={STREAM_DATA}
          xKey="week"
          stacked="stream"
          gradient={false}
          curve="natural"
          showGrid={false}
          showLegend
          series={STREAM_SERIES.map((s) => ({ ...s, fillOpacity: 0.72, strokeWidth: 0 }))}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${STREAM_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="week"
      stacked="stream"
      gradient={false}
      curve="natural"
      showGrid={false}
      showLegend
      series={series.map((s) => ({ ...s, fillOpacity: 0.72, strokeWidth: 0 }))}
    />
  )
}`,
    },
    {
      id: 'range',
      title: '数值区间',
      description: '字段值写成 [低, 高] 就画成区间。',
      align: 'start',
      render: () => (
        <AreaChart
          data={TEMPERATURE_DATA}
          xKey="day"
          gradient={false}
          showYAxis
          showLegend
          yDomain={[10, 35]}
          series={[
            { dataKey: 'range', label: '最低到最高', unit: '°C', strokeWidth: 0 },
            { dataKey: 'median', label: '平均', unit: '°C', fillOpacity: 0, hue: 'peach' },
          ]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TEMPERATURE_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="day"
      gradient={false}
      showYAxis
      showLegend
      yDomain={[10, 35]}
      series={[
        { dataKey: 'range', label: '最低到最高', unit: '°C', strokeWidth: 0 },
        { dataKey: 'median', label: '平均', unit: '°C', fillOpacity: 0, hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'positive-negative',
      title: '正负分色',
      description: 'negativeHue 设置零线以下的颜色。',
      align: 'start',
      render: () => (
        <AreaChart
          data={CASH_DATA}
          xKey="month"
          showYAxis
          annotations={[{ y: 0 }]}
          series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${CASH_DATA_CODE}

export function Example() {
  return (
    <AreaChart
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
      id: 'brush',
      title: '范围滑块',
      description: '拖动两端改变显示范围，拖动中间平移。',
      align: 'start',
      render: () => (
        <AreaChart
          data={LOAD_DATA}
          xKey="hour"
          className="h-68"
          showYAxis
          brush={{ startIndex: 12, endIndex: 36 }}
          series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <AreaChart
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
        <AreaChart
          data={LOAD_DATA}
          xKey="hour"
          showYAxis
          zoomable
          series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <AreaChart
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
          <AreaChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-40"
            syncId="traffic"
            showXAxis={false}
            showYAxis
            yAxisWidth={44}
            series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
          />
          <BarChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-48"
            syncId="traffic"
            showYAxis
            yAxisWidth={44}
            brush
            series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
          />
        </div>
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'

${LOAD_DATA_CODE}

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <AreaChart
        data={data}
        xKey="hour"
        className="h-40"
        syncId="traffic"
        showXAxis={false}
        showYAxis
        yAxisWidth={44}
        series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
      />
      <BarChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="traffic"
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
      title: '区间、标记点与轴标题',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          className="h-68"
          showYAxis
          yDomain={[0, 1000]}
          xTitle="月份"
          yTitle="流量（MB/s）"
          bands={[
            { y1: 800, y2: 1000, label: '超出带宽', hue: 'coral' },
            { x1: '3月', x2: '4月', label: '大促', hue: 'peach' },
          ]}
          markers={[{ x: '5月', y: 735, label: '新机房上线' }]}
          series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      className="h-68"
      showYAxis
      yDomain={[0, 1000]}
      xTitle="月份"
      yTitle="流量（MB/s）"
      bands={[
        { y1: 800, y2: 1000, label: '超出带宽', hue: 'coral' },
        { x1: '3月', x2: '4月', label: '大促', hue: 'peach' },
      ]}
      markers={[{ x: '5月', y: 735, label: '新机房上线' }]}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}`,
    },
    {
      id: 'patterns-and-labels',
      title: '图案填充与数值标签',
      description: 'pattern 让序列不靠颜色也能区分。',
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          showLegend
          margin={{ top: 24, left: 20, right: 20 }}
          series={[
            { dataKey: 'inbound', label: '入站流量', unit: 'MB/s', pattern: 'diagonal', showLabels: true },
            { dataKey: 'outbound', label: '出站流量', unit: 'MB/s', pattern: 'dots', hue: 'aqua' },
          ]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      showLegend
      margin={{ top: 24, left: 20, right: 20 }}
      series={[
        { dataKey: 'inbound', label: '入站流量', unit: 'MB/s', pattern: 'diagonal', showLabels: true },
        { dataKey: 'outbound', label: '出站流量', unit: 'MB/s', pattern: 'dots', hue: 'aqua' },
      ]}
    />
  )
}`,
    },
    {
      id: 'missing-values',
      title: '缺失数据',
      description: '默认在缺失处断开，connectNulls 跨过缺失值连线。',
      align: 'start',
      render: () => (
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <AreaChart data={GAP_DATA} xKey="hour" className="h-44" showDots series={[{ dataKey: 'p95', label: '断开', unit: 'ms' }]} showLegend />
          <AreaChart
            data={GAP_DATA}
            xKey="hour"
            className="h-44"
            showDots
            connectNulls
            showLegend
            series={[{ dataKey: 'p95', label: '连接', unit: 'ms' }]}
          />
        </div>
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

${GAP_DATA_CODE}

export function Example() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <AreaChart data={data} xKey="hour" className="h-44" showDots series={[{ dataKey: 'p95', label: '断开', unit: 'ms' }]} showLegend />
      <AreaChart
        data={data}
        xKey="hour"
        className="h-44"
        showDots
        connectNulls
        showLegend
        series={[{ dataKey: 'p95', label: '连接', unit: 'ms' }]}
      />
    </div>
  )
}`,
    },
  ],
}

export default demo
