import { FloorPlanSensorCard } from '@/components/cards/floor-plan-sensor-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FloorPlanSensorCard
                  tone="aqua"
                  title="全屋传感器"
                  rooms={[
                    { name: '客厅', temp: '23.4°', humidity: '52%', lightOn: true, hue: 'peach' },
                    { name: '主卧', temp: '22.0°', humidity: '54%', lightOn: false, hue: 'lilac' },
                    { name: '书房', temp: '24.1°', humidity: '48%', lightOn: true, hue: 'sky' },
                    { name: '厨房', temp: '25.0°', humidity: '58%', lightOn: false, hue: 'mint' },
                  ]}
                />
)

export default preview
