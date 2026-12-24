import { BulletChart } from '@/components/ui/bullet-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="mx-auto w-full max-w-xl">
        <BulletChart
          items={[
            { label: '季度营收完成', subtitle: 'Q4 累计', value: 86, target: 90, max: 100, ranges: [55, 80, 100], unit: '%' },
            { label: '缓存命中率', subtitle: '华东边缘', value: 76, target: 80, max: 100, ranges: [50, 75, 100], unit: '%' },
            { label: 'P99 响应耗时', subtitle: '网关层', value: 42, target: 50, max: 100, ranges: [40, 70, 100], unit: 'ms' },
          ]}
        />
      </div>
    ),
    code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      items={[
        { label: 'API 可用率', value: 99.94, target: 99.9, max: 100, unit: '%' },
        { label: '缓存命中率', value: 76, target: 80, max: 100, unit: '%' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'uniform-hue-and-overtarget',
      title: '统一色系、自动区间与超额达成',
      description: '图表级 hue 统一所有条目配色；省略 ranges / max 时自动推算刻度区间，支持超额值与无目标线项。',
      render: () => (
        <div className="mx-auto w-full max-w-xl">
          <BulletChart
            hue="sky"
            items={[
              { label: '新客签约额', value: 118, target: 100, unit: '万' },
              { label: '工单一次解决率', value: 84, target: 88, unit: '%' },
              { label: '月活跃团队（无目标线）', value: 640, max: 800, unit: '个' },
            ]}
          />
        </div>
      ),
      code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      hue="sky"
      items={[
        { label: '新客签约额', value: 118, target: 100, unit: '万' },
        { label: '工单一次解决率', value: 84, target: 88, unit: '%' },
        { label: '月活跃团队', value: 640, max: 800, unit: '个' },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-bullet',
      title: '深色背景',
      surface: 'dark',
      render: () => (
        <div className="mx-auto w-full max-w-xl">
          <BulletChart
            tone="ink"
            items={[
              { label: '边缘节点可用率', subtitle: 'SLA 99.9%', value: 99.95, target: 99.9, max: 100, ranges: [95, 99, 100], unit: '%' },
              { label: '缓存命中率', subtitle: '静态资源', value: 91, target: 95, max: 100, ranges: [60, 85, 100], unit: '%' },
            ]}
          />
        </div>
      ),
      code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      tone="ink"
      items={[
        { label: '边缘节点可用率', subtitle: 'SLA 99.9%', value: 99.95, target: 99.9, max: 100, unit: '%' },
        { label: '缓存命中率', subtitle: '静态资源', value: 91, target: 95, max: 100, unit: '%' },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
