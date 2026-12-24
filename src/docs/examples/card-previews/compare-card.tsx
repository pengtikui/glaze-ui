import { CompareCard } from '@/components/cards/compare-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CompareCard
                  tone="rose"
                  label="本周对比上周"
                  delta="+18%"
                  primary={{ label: '本周', value: 84, display: '84h' }}
                  secondary={{ label: '上周', value: 71, display: '71h' }}
                />
)

export default preview
