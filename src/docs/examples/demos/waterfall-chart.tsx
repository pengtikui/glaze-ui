import { WaterfallChart } from '@/components/ui/waterfall-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <WaterfallChart
        showYAxis
        data={[
          { label: '期初 ARR', value: 420, isTotal: true },
          { label: '新客签约', value: 145 },
          { label: '增购席位', value: 68 },
          { label: '降配缩减', value: -34 },
          { label: '客户流失', value: -29 },
          { label: '期末 ARR', isTotal: true },
        ]}
        yTickFormatter={(v) => `¥${v}万`}
        valueFormatter={(v, kind) =>
          kind === 'total'
            ? `¥${v}万`
            : `${v > 0 ? '+' : '-'}¥${Math.abs(v)}万`
        }
      />
    ),
    code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      showYAxis
      data={[
        { label: '期初 ARR', value: 420, isTotal: true },
        { label: '新客签约', value: 145 },
        { label: '增购席位', value: 68 },
        { label: '降配缩减', value: -34 },
        { label: '客户流失', value: -29 },
        { label: '期末 ARR', isTotal: true },
      ]}
      valueFormatter={(v, kind) =>
        kind === 'total' ? \`¥\${v}万\` : \`\${v > 0 ? '+' : '-'}¥\${Math.abs(v)}万\`
      }
    />
  )
}`,
  },
  examples: [
    {
      id: 'subtotals-and-hue',
      title: '中间小计与自定义汇总色',
      description: '在中间节点设 isTotal: true 自动汇总截至当前的累计值；totalHue 更改汇总柱色系。',
      align: 'start',
      render: () => (
        <WaterfallChart
          totalHue="sky"
          showYAxis
          data={[
            { label: '营业收入', value: 860, isTotal: true },
            { label: '云资源成本', value: -240 },
            { label: '毛利', isTotal: true, hue: 'accent' },
            { label: '研发费用', value: -210 },
            { label: '销售与管理', value: -140 },
            { label: '净利润', isTotal: true },
          ]}
          yTickFormatter={(v) => `¥${v}万`}
          valueFormatter={(v, kind) =>
            kind === 'total' ? `¥${v}万` : `${v > 0 ? '+' : '-'}¥${Math.abs(v)}万`
          }
        />
      ),
      code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      totalHue="sky"
      showYAxis
      data={[
        { label: '营业收入', value: 860, isTotal: true },
        { label: '云资源成本', value: -240 },
        { label: '毛利', isTotal: true, hue: 'accent' },
        { label: '研发费用', value: -210 },
        { label: '销售与管理', value: -140 },
        { label: '净利润', isTotal: true },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-minimal',
      title: '深色精简模式',
      description: 'tone="ink" 适配深色容器，关闭 showLegend 与 showLabels 保持紧凑。',
      align: 'start',
      surface: 'dark',
      render: () => (
        <WaterfallChart
          tone="ink"
          showLegend={false}
          showLabels={false}
          showYAxis
          data={[
            { label: '期初', value: 120, isTotal: true },
            { label: '新增', value: 54 },
            { label: '扩容', value: 28 },
            { label: '退订', value: -19 },
            { label: '期末', isTotal: true },
          ]}
        />
      ),
      code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      tone="ink"
      showLegend={false}
      showLabels={false}
      showYAxis
      data={[
        { label: '期初', value: 120, isTotal: true },
        { label: '新增', value: 54 },
        { label: '退订', value: -19 },
        { label: '期末', isTotal: true },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
