import { RadialGoalsCard } from '@/components/cards/radial-goals-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RadialGoalsCard
    tone="white"
    title="季度目标"
    subtitle="Q4 OKR"
    centerValue="86%"
    goals={[
      { name: '营收达成', value: 94, hue: 'periwinkle', detail: '¥462万' },
      { name: '净留存', value: 86, hue: 'aqua', detail: '124%' },
      { name: '交付周期', value: 78, hue: 'peach', detail: '4.2 天' },
    ]}
  />
)

export default preview
