import { HeatmapCard } from '@/components/cards/heatmap-card'
import type { CardPreview } from '@/docs/examples/types'

// One row per day from Monday, one value per hour: commit activity from 0 (none) to 4 (most)
const COMMITS_BY_HOUR = [
  [1, 0, 0, 0, 0, 1, 0, 1, 1, 3, 4, 3, 1, 1, 1, 2, 1, 1, 1, 3, 4, 3, 3, 1],
  [0, 1, 0, 0, 0, 0, 1, 1, 1, 3, 3, 4, 1, 1, 1, 1, 2, 1, 1, 3, 3, 4, 3, 1],
  [0, 0, 1, 0, 0, 0, 0, 2, 1, 3, 3, 3, 2, 1, 1, 1, 1, 2, 1, 3, 3, 3, 4, 1],
  [0, 0, 0, 1, 0, 0, 0, 1, 2, 3, 3, 3, 1, 2, 1, 1, 1, 1, 2, 3, 3, 3, 3, 2],
  [0, 0, 0, 0, 1, 0, 0, 1, 1, 4, 3, 3, 1, 1, 2, 1, 1, 1, 1, 4, 3, 3, 3, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 3, 2, 2, 2, 4, 4, 4, 4, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 2, 3, 2, 2, 4, 4, 4, 4, 0],
].flat()

const preview: CardPreview = () => (
  <HeatmapCard tone="white" title="代码提交" matrix={COMMITS_BY_HOUR} />
)

export default preview
