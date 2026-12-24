import { PomodoroCard } from '@/components/cards/pomodoro-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PomodoroCard tone="coral" task="写周报" minutes={25} />
)

export default preview
