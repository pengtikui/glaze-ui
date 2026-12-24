import { DotMatrixCard } from '@/components/cards/dot-matrix-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DotMatrixCard tone="white" label="容器存活" subLabel="22 / 24 运行" total={24} active={22} />
)

export default preview
