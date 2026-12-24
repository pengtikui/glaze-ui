import { WeatherCard } from '@/components/cards/weather-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WeatherCard tone="sky" city="上海" temp={21} condition="晴朗" feelsLike="湿度 52%" />
)

export default preview
