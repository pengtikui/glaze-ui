import { ChatPreviewCard } from '@/components/cards/chat-preview-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ChatPreviewCard
    tone="white"
    channel="产品研发群"
    onlineLabel="3 人在线"
    messages={[
      { sender: '周舟', text: '登录页改版什么时候上线？', time: '10:02' },
      { sender: '林一', text: '今晚灰度，明早全量', mine: true, time: '10:05' },
    ]}
  />
)

export default preview
