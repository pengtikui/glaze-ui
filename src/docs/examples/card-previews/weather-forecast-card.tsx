import { WeatherForecastCard } from '@/components/cards/weather-forecast-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WeatherForecastCard
                  tone="sky"
                  location="上海"
                  days={[
                    { day: '今', high: 22, low: 14, rain: '10%' },
                    { day: '六', high: 24, low: 15, rain: '5%' },
                    { day: '日', high: 20, low: 13, rain: '40%' },
                    { day: '一', high: 19, low: 11, rain: '15%' },
                    { day: '二', high: 23, low: 14, rain: '0%' },
                  ]}
                />
)

export default preview
