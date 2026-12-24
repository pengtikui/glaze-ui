import { TypeSpecimenCard } from '@/components/cards/type-specimen-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TypeSpecimenCard
    name="IBM Plex Sans"
    defaultWeight={600}
    weights={[
      { value: 400, label: '常规' },
      { value: 500, label: '中等' },
      { value: 600, label: '半粗' },
      { value: 700, label: '粗体' },
    ]}
  />
)

export default preview
