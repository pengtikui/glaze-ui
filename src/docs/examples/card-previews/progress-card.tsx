import { ProgressCard } from '@/components/cards/progress-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ProgressCard tone="peach" label="存储已用" percent={71} description="11.4 TB / 共 16 TB" />
)

export default preview
