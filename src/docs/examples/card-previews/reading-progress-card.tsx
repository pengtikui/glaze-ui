import { ReadingProgressCard } from '@/components/cards/reading-progress-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ReadingProgressCard title="置身事内" author="兰小欢" page={218} totalPages={352} timeLeft="还剩约 3 小时" hue="peach" />
)

export default preview
