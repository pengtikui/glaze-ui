import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="grid w-full max-w-lg grid-cols-3 gap-4">
        <div className="rounded-inner bg-glaze-n25 p-3">
          <span className="text-2xs font-medium text-glaze-n700">面积</span>
          <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" className="h-12" />
        </div>
        <div className="rounded-inner bg-glaze-n25 p-3">
          <span className="text-2xs font-medium text-glaze-n700">折线</span>
          <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" className="h-12" />
        </div>
        <div className="rounded-inner bg-glaze-n25 p-3">
          <span className="text-2xs font-medium text-glaze-n700">柱状</span>
          <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" className="h-12" />
        </div>
      </div>
    ),
    code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" className="h-12" />
      <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" className="h-12" />
      <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" className="h-12" />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'inside-metric-tiles',
      title: '指标卡片',
      align: 'start',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          <Tile tone="white" className="p-5 min-h-32">
            <span className="text-xs font-medium text-glaze-n600">活跃用户</span>
            <span className="font-glaze-display text-2xl font-semibold">12,480</span>
            <SparkChart data={[82, 91, 88, 102, 114, 124]} variant="area" className="h-9.5" unit="k" />
          </Tile>
          <Tile tone="accent" className="p-5 min-h-32">
            <span className="text-xs font-medium opacity-75">缓存命中率</span>
            <span className="font-glaze-display text-2xl font-semibold">96.4%</span>
            <SparkChart data={[91, 93, 92, 95, 94, 96.4]} variant="line" curve="linear" className="h-9.5" unit="%" />
          </Tile>
          <Tile tone="ink" className="p-5 min-h-32">
            <span className="text-xs font-medium opacity-75">每秒请求</span>
            <span className="font-glaze-display text-2xl font-semibold">48.2k</span>
            <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" className="h-9.5" unit="k/s" />
          </Tile>
        </div>
      ),
      code: `import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <span className="text-xs opacity-75">每秒请求</span>
      <span className="font-glaze-display text-2xl font-semibold">48.2k</span>
      <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" className="h-9.5" unit="k/s" />
    </Tile>
  )
}`,
    },
    {
      id: 'curve-and-highlight',
      title: '末项高亮',
      description: 'highlightLast 默认开启，传 false 关闭。',
      render: () => (
        <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1 rounded-inner bg-glaze-n25 p-3.5">
            <span className="text-xs font-medium text-glaze-n700">高亮末项</span>
            <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast className="h-12" />
          </div>
          <div className="flex flex-col gap-1 rounded-inner bg-glaze-n25 p-3.5">
            <span className="text-xs font-medium text-glaze-n700">不高亮</span>
            <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast={false} className="h-12" />
          </div>
        </div>
      ),
      code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast className="h-12" />
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast={false} className="h-12" />
    </div>
  )
}`,
    },
    {
      id: 'labeled-and-no-tooltip',
      title: '带标签数据、自定义格式与静默态',
      description: 'data 传 { label, value } 对象数组时悬停提示显示对应日期标签；showTooltip={false} 用于表格行内嵌静态趋势。',
      render: () => (
        <div className="flex w-full max-w-lg flex-col gap-4">
          <div className="rounded-inner bg-glaze-n25 p-3.5">
            <div className="mb-1 text-xs font-medium text-glaze-n700">带标签悬停提示</div>
            <SparkChart
              data={[
                { label: '周一', value: 124 },
                { label: '周二', value: 168 },
                { label: '周三', value: 152 },
                { label: '周四', value: 210 },
                { label: '周五', value: 248 },
              ]}
              variant="area"
             
              label="订单量"
              strokeWidth={2.8}
              valueFormatter={(v) => `${v} 单`}
              className="h-14"
            />
          </div>
          <div className="flex items-center justify-between rounded-inner bg-glaze-n25 px-4 py-2.5">
            <span className="text-sm font-medium">静默内嵌（showTooltip=false）</span>
            <SparkChart
              data={[18, 24, 21, 29, 34, 38]}
              variant="line"
             
              showTooltip={false}
              className="h-8 w-28"
            />
          </div>
        </div>
      ),
      code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <SparkChart
        data={[
          { label: '周一', value: 124 },
          { label: '周二', value: 168 },
          { label: '周三', value: 248 },
        ]}
        variant="area"
       
        label="订单量"
        valueFormatter={(v) => \`\${v} 单\`}
        className="h-14"
      />
      <SparkChart data={[18, 24, 21, 29, 34]} variant="line" showTooltip={false} className="h-8 w-28" />
    </div>
  )
}`,
    },
  ],
}

export default demo
