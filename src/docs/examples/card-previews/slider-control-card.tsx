import { SliderControlCard } from '@/components/cards/slider-control-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SliderControlCard tone="white" label="环境光亮度" defaultValue={72} unit="%" hue="periwinkle" />
)

export default preview
