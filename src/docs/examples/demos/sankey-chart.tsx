import { SankeyChart } from '@/components/ui/sankey-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <SankeyChart
        nodes={[
          { name: '自然搜索' },
          { name: '社区推荐' },
          { name: '付费推广' },
          { name: '注册试用' },
          { name: '未注册离开' },
          { name: '继续免费' },
          { name: '专业版' },
          { name: '企业版' },
        ]}
        links={[
          { source: 0, target: 3, value: 360 },
          { source: 0, target: 4, value: 160 },
          { source: 1, target: 3, value: 240 },
          { source: 1, target: 4, value: 80 },
          { source: 2, target: 3, value: 100 },
          { source: 2, target: 4, value: 60 },
          { source: 3, target: 5, value: 490 },
          { source: 3, target: 6, value: 150 },
          { source: 3, target: 7, value: 60 },
        ]}
        valueFormatter={(v) => `${v} 人`}
      />
    ),
    code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodes={[
        { name: '自然搜索' },
        { name: '社区推荐' },
        { name: '付费推广' },
        { name: '注册试用' },
        { name: '未注册离开' },
        { name: '继续免费' },
        { name: '专业版' },
        { name: '企业版' },
      ]}
      links={[
        { source: 0, target: 3, value: 360 },
        { source: 0, target: 4, value: 160 },
        { source: 1, target: 3, value: 240 },
        { source: 1, target: 4, value: 80 },
        { source: 2, target: 3, value: 100 },
        { source: 2, target: 4, value: 60 },
        { source: 3, target: 5, value: 490 },
        { source: 3, target: 6, value: 150 },
        { source: 3, target: 7, value: 60 },
      ]}
      valueFormatter={(v) => \`\${v} 人\`}
    />
  )
}`,
  },
  examples: [
    {
      id: 'sizing-and-budget',
      title: '节点尺寸与预算分配',
      description: 'nodeWidth 和 nodePadding 调整节点宽窄与间距；节点不传 hue 时自动分配配色。',
      align: 'start',
      render: () => (
        <SankeyChart
          nodeWidth={16}
          nodePadding={28}
          valueFormatter={(v) => `¥${v}万`}
          nodes={[
            { name: '年度研发预算' },
            { name: '基础设施' },
            { name: '模型与算法' },
            { name: '产品工程' },
            { name: '算力租赁' },
            { name: '存储与网络' },
          ]}
          links={[
            { source: 0, target: 1, value: 420 },
            { source: 0, target: 2, value: 360 },
            { source: 0, target: 3, value: 220 },
            { source: 1, target: 4, value: 260 },
            { source: 1, target: 5, value: 160 },
            { source: 2, target: 4, value: 240 },
          ]}
        />
      ),
      code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodeWidth={16}
      nodePadding={28}
      valueFormatter={(v) => \`¥\${v}万\`}
      nodes={[
        { name: '年度研发预算' },
        { name: '基础设施' },
        { name: '模型与算法' },
        { name: '产品工程' },
        { name: '算力租赁' },
        { name: '存储与网络' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 2, value: 360 },
        { source: 0, target: 3, value: 220 },
        { source: 1, target: 4, value: 260 },
        { source: 1, target: 5, value: 160 },
        { source: 2, target: 4, value: 240 },
      ]}
    />
  )
}`,
    },
    {
      id: 'dark-sankey',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <SankeyChart
          tone="ink"
          valueFormatter={(v) => `${v} GB/s`}
          nodes={[
            { name: '公网入口' },
            { name: 'CDN 命中' },
            { name: '源站网关' },
            { name: '静态桶' },
            { name: 'API 集群' },
          ]}
          links={[
            { source: 0, target: 1, value: 680 },
            { source: 0, target: 2, value: 320 },
            { source: 2, target: 3, value: 140 },
            { source: 2, target: 4, value: 180 },
          ]}
        />
      ),
      code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      tone="ink"
      valueFormatter={(v) => \`\${v} GB/s\`}
      nodes={[
        { name: '公网入口' },
        { name: 'CDN 命中' },
        { name: '源站网关' },
      ]}
      links={[
        { source: 0, target: 1, value: 680 },
        { source: 0, target: 2, value: 320 },
      ]}
    />
  )
}`,
    },
    {
      id: 'align-left',
      title: '按层级对齐',
      description: 'align="left" 让每个节点停在自己的层级，不推到最右。',
      align: 'start',
      render: () => (
        <SankeyChart
          align="left"
          linkCurvature={0.62}
          nodes={[
            { name: '首页' },
            { name: '搜索' },
            { name: '商品页' },
            { name: '离开', color: 'var(--glaze-n400)' },
            { name: '下单', hue: 'mint' },
          ]}
          links={[
            { source: 0, target: 1, value: 420 },
            { source: 0, target: 3, value: 180 },
            { source: 1, target: 2, value: 320 },
            { source: 1, target: 3, value: 100 },
            { source: 2, target: 4, value: 210 },
          ]}
        />
      ),
      code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      align="left"
      linkCurvature={0.62}
      nodes={[
        { name: '首页' },
        { name: '搜索' },
        { name: '商品页' },
        { name: '离开', color: 'var(--glaze-n400)' },
        { name: '下单', hue: 'mint' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 3, value: 180 },
        { source: 1, target: 2, value: 320 },
        { source: 1, target: 3, value: 100 },
        { source: 2, target: 4, value: 210 },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
