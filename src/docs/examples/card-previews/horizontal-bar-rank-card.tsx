import { HorizontalBarRankCard } from '@/components/cards/horizontal-bar-rank-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HorizontalBarRankCard
    tone="white"
    title="模块调用量"
    subtitle="单位：万次"
    categoryKey="name"
    valueKey="calls"
    valueLabel="调用量"
    unit="万"
    hue="sky"
    data={[
      { name: '身份鉴权', calls: 148 },
      { name: '消息推送', calls: 116 },
      { name: '文件存储', calls: 92 },
      { name: '全文检索', calls: 74 },
    ]}
  />
)

export default preview
