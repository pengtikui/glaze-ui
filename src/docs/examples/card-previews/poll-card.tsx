import { PollCard } from '@/components/cards/poll-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <PollCard
    tone="white"
    question="本周技术分享主题"
    defaultValue="p2"
    options={[
      { id: 'p1', label: 'PostgreSQL 索引优化', votes: 14, hue: 'sky' },
      { id: 'p2', label: '边缘缓存一致性实践', votes: 23, hue: 'periwinkle' },
      { id: 'p3', label: '前端构建提速复盘', votes: 11, hue: 'mint' },
    ]}
    onValueChange={(id) => toast({ title: `已投票给选项 ${id}`, status: 'normal' })}
  />
)

export default preview
