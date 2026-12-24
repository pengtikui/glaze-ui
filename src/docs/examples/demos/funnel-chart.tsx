import { FunnelChart } from '@/components/ui/funnel-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="mx-auto w-full max-w-lg">
        <FunnelChart
          showConversion
          hue="accent"
          steps={[
            { label: '访问落地页', value: 12480 },
            { label: '注册试用', value: 4860 },
            { label: '完成首次部署', value: 2180 },
            { label: '付费订阅', value: 740 },
          ]}
        />
      </div>
    ),
    code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      showConversion
      hue="accent"
      steps={[
        { label: '访问落地页', value: 12480 },
        { label: '注册试用', value: 4860 },
        { label: '完成首次部署', value: 2180 },
        { label: '付费订阅', value: 740 },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'centered',
      title: '居中形态',
      render: () => (
        <div className="mx-auto w-full max-w-lg">
          <FunnelChart
            variant="centered"
            steps={[
              { label: '线索进入', value: 820 },
              { label: '方案演示', value: 490 },
              { label: '商务报价', value: 240 },
              { label: '正式签约', value: 128 },
            ]}
          />
        </div>
      ),
      code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="centered"
      steps={[
        { label: '线索进入', value: 820 },
        { label: '方案演示', value: 490 },
        { label: '商务报价', value: 240 },
        { label: '正式签约', value: 128 },
      ]}
    />
  )
}`,
    },
    {
      id: 'display-value-and-dark',
      title: '自定义显示文本与深色背景',
      description: '步骤支持 displayValue 与显式 pct；tone="ink" 适配深色卡片。',
      surface: 'dark',
      render: () => (
        <div className="mx-auto w-full max-w-lg">
          <FunnelChart
            tone="ink"
            variant="centered"
            showConversion
            hue="accent"
            steps={[
              { label: '商机总额', displayValue: '¥480万', pct: 100 },
              { label: '进入 POC', displayValue: '¥290万', pct: 60 },
              { label: '法务审批', displayValue: '¥165万', pct: 34 },
              { label: '回款确认', displayValue: '¥128万', pct: 27 },
            ]}
          />
        </div>
      ),
      code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      tone="ink"
      variant="centered"
      showConversion
      hue="accent"
      steps={[
        { label: '商机总额', displayValue: '¥480万', pct: 100 },
        { label: '进入 POC', displayValue: '¥290万', pct: 60 },
        { label: '法务审批', displayValue: '¥165万', pct: 34 },
        { label: '回款确认', displayValue: '¥128万', pct: 27 },
      ]}
    />
  )
}`,
    },
    {
      id: 'trapezoid',
      title: '梯形漏斗',
      align: 'start',
      render: () => (
        <FunnelChart
          variant="trapezoid"
          steps={[
            { label: '浏览商品', value: 12480, displayValue: '12,480' },
            { label: '加入购物车', value: 5210, displayValue: '5,210' },
            { label: '提交订单', value: 2860, displayValue: '2,860' },
            { label: '完成支付', value: 2390, displayValue: '2,390' },
          ]}
        />
      ),
      code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="trapezoid"
      steps={[
        { label: '浏览商品', value: 12480, displayValue: '12,480' },
        { label: '加入购物车', value: 5210, displayValue: '5,210' },
        { label: '提交订单', value: 2860, displayValue: '2,860' },
        { label: '完成支付', value: 2390, displayValue: '2,390' },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
