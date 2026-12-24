import { StreakCard } from '@/components/cards/streak-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <StreakCard tone="peach" label="阅读打卡" days={28} week={[true, true, true, true, true, true, false]} />
)

export default preview
