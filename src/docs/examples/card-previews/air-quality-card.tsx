import { AirQualityCard } from '@/components/cards/air-quality-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AirQualityCard
    location="上海 · 静安"
    aqi={68}
    pollutants={[
      { label: 'PM2.5', value: 42 },
      { label: 'PM10', value: 71 },
      { label: '臭氧', value: 88 },
    ]}
  />
)

export default preview
