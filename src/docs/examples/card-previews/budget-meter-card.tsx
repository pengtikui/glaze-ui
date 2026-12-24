import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BudgetMeterCard
                  tone="white"
                  label="本月云资源预算"
                  spent={14200}
                  budget={20000}
                  categories={[
                    { name: '计算', amount: '¥7,800', hue: 'periwinkle' },
                    { name: '存储', amount: '¥3,900', hue: 'aqua' },
                    { name: '带宽', amount: '¥2,500', hue: 'peach' },
                  ]}
                />
)

export default preview
