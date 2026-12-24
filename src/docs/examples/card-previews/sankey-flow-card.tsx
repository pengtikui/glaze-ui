import { SankeyFlowCard } from '@/components/cards/sankey-flow-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SankeyFlowCard
    tone="white"
    title="获客转化流向"
    subtitle="近 30 天 · 访客数"
    totalLabel="42,800 访客"
    valueFormatter={(v) => `${Number(v).toLocaleString('zh-CN')} 人`}
    nodes={[
      { name: '自然搜索', hue: 'periwinkle' },
      { name: '内容社区', hue: 'sky' },
      { name: '广告投放', hue: 'peach' },
      { name: '注册试用', hue: 'aqua' },
      { name: '直接离开', hue: 'rose' },
      { name: '付费转化', hue: 'mint' },
      { name: '试用沉睡', hue: 'lemon' },
    ]}
    links={[
      { source: 0, target: 3, value: 9400 },
      { source: 0, target: 4, value: 10200 },
      { source: 1, target: 3, value: 6800 },
      { source: 1, target: 4, value: 5400 },
      { source: 2, target: 3, value: 4200 },
      { source: 2, target: 4, value: 6800 },
      { source: 3, target: 5, value: 6400 },
      { source: 3, target: 6, value: 14000 },
    ]}
  />
)

export default preview
