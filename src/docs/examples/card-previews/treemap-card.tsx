import { TreemapCard } from '@/components/cards/treemap-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TreemapCard
    tone="white"
    title="云资源月度开销"
    subtitle="11 月账单 · 按服务"
    total="¥48,600"
    valueFormatter={(v) => `¥${Number(v).toLocaleString('zh-CN')}`}
    data={[
      { name: 'GPU 推理', size: 18400, hue: 'periwinkle' },
      { name: '容器集群', size: 11200, hue: 'sky' },
      { name: '托管数据库', size: 7800, hue: 'aqua' },
      { name: '对象存储', size: 5100, hue: 'mint' },
      { name: 'CDN 流量', size: 3600, hue: 'peach' },
      { name: '日志检索', size: 2500, hue: 'lilac' },
    ]}
  />
)

export default preview
