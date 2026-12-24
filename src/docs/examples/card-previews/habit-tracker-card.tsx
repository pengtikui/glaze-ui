import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HabitTrackerCard
                  tone="mint"
                  title="习惯打卡"
                  habits={[
                    { name: '晨间阅读', hue: 'mint', days: [true, true, true, true, true, false, false] },
                    { name: '每日喝水', hue: 'sky', days: [true, true, true, true, false, false, false] },
                    { name: '晚间拉伸', hue: 'peach', days: [true, false, true, true, true, false, false] },
                  ]}
                />
)

export default preview
