import { AiMemoryCard } from '@/components/cards/ai-memory-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiMemoryCard
    memories={[
      { id: '1', text: '住在成都，时区 UTC+8', time: '9 月 12 日' },
      { id: '2', text: '写周报时先列数据，再写结论', time: '9 月 28 日' },
      { id: '3', text: '对花生过敏，推荐菜谱时避开', time: '10 月 3 日' },
      { id: '4', text: '正在准备 11 月的半程马拉松', time: '10 月 9 日' },
      { id: '5', text: '代码示例用 TypeScript', time: '昨天' },
    ]}
  />
)

export default preview
