import { AiVoiceCard } from '@/components/cards/ai-voice-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiVoiceCard
    tone="white"
    title="语音助手"
    modelLabel="Realtime · 4o"
    defaultState="listening"
    duration="00:24"
    caption="帮我查一下上海到北京明天上午的直飞航班。"
    hue="periwinkle"
  />
)

export default preview
