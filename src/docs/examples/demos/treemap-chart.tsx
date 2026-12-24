import { TreemapChart } from '@/components/ui/treemap-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const BUDGET_TREE = [
  {
    name: '研发',
    hue: 'accent' as const,
    children: [
      { name: '人力', size: 420 },
      { name: '云资源', size: 180 },
      { name: '工具', size: 60 },
    ],
  },
  {
    name: '市场',
    hue: 'aqua' as const,
    children: [
      { name: '投放', size: 260 },
      { name: '活动', size: 90 },
    ],
  },
  { name: '行政', hue: 'peach' as const, children: [{ name: '房租', size: 150 }, { name: '差旅', size: 50 }] },
]

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <TreemapChart
        data={[
          { name: 'GPU 推理集群', size: 420 },
          { name: '对象存储', size: 260 },
          { name: '边缘带宽', size: 190 },
          { name: '托管数据库', size: 150 },
          { name: '日志检索', size: 95 },
          { name: '监控告警', size: 65 },
        ]}
        valueFormatter={(v) => `¥${Number(v).toLocaleString()}`}
      />
    ),
    code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      data={[
        { name: 'GPU 推理集群', size: 420 },
        { name: '对象存储', size: 260 },
        { name: '边缘带宽', size: 190 },
      ]}
      valueFormatter={(v) => \`¥\${v}\`}
    />
  )
}`,
  },
  examples: [
    {
      id: 'nested-and-datakey',
      title: '层级分组与自定义数值键',
      description: '通过 children 构建分组层级，dataKey 指定数值字段名；不传 hue 时自动循环分配色系。',
      align: 'start',
      render: () => (
        <TreemapChart
          dataKey="gb"
          valueFormatter={(v) => `${v} GB`}
          data={[
            {
              name: '数据库',
              children: [
                { name: '订单主库', gb: 320 },
                { name: '分析只读库', gb: 210 },
              ],
            },
            {
              name: '对象存储',
              children: [
                { name: '媒体资源', gb: 280 },
                { name: '冷备归档', gb: 160 },
              ],
            },
            { name: '日志索引', gb: 120 },
          ]}
        />
      ),
      code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      dataKey="gb"
      valueFormatter={(v) => \`\${v} GB\`}
      data={[
        {
          name: '数据库',
          children: [
            { name: '订单主库', gb: 320 },
            { name: '分析只读库', gb: 210 },
          ],
        },
        {
          name: '对象存储',
          children: [
            { name: '媒体资源', gb: 280 },
            { name: '冷备归档', gb: 160 },
          ],
        },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-treemap',
      title: '深色背景与高亮色块',
      description: 'tone="ink" 适配深色容器；单项传 color 可用实色突出重点。',
      align: 'start',
      surface: 'dark',
      render: () => (
        <TreemapChart
          tone="ink"
          data={[
            { name: '推理算力', size: 480, color: 'var(--glaze-accent-500)' },
            { name: '向量检索', size: 220 },
            { name: '带宽分发', size: 170 },
            { name: '对象存储', size: 130 },
          ]}
          valueFormatter={(v) => `¥${v} 万`}
        />
      ),
      code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      tone="ink"
      data={[
        { name: '推理算力', size: 480, color: 'var(--glaze-accent-500)' },
        { name: '向量检索', size: 220 },
        { name: '带宽分发', size: 170 },
      ]}
      valueFormatter={(v) => \`¥\${v} 万\`}
    />
  )
}`,
    },
    {
      id: 'drilldown',
      title: '逐级下钻',
      description: '点击分组进入下一级，面包屑返回。',
      align: 'start',
      render: () => (
        <TreemapChart drilldown data={BUDGET_TREE} valueFormatter={(v) => `¥${v} 万`} />
      ),
      code: `import { TreemapChart, type TreemapNode } from '@/components/ui/treemap-chart'

const data: TreemapNode[] = [
  {
    name: '研发',
    hue: 'accent',
    children: [
      { name: '人力', size: 420 },
      { name: '云资源', size: 180 },
      { name: '工具', size: 60 },
    ],
  },
  {
    name: '市场',
    hue: 'aqua',
    children: [
      { name: '投放', size: 260 },
      { name: '活动', size: 90 },
    ],
  },
  { name: '行政', hue: 'peach', children: [{ name: '房租', size: 150 }, { name: '差旅', size: 50 }] },
]

export function Example() {
  return (
    <TreemapChart drilldown data={data} valueFormatter={(v) => \`¥\${v} 万\`} />
  )
}`,
    },
  ],
}

export default demo
