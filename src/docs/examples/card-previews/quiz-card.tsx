import { QuizCard } from '@/components/cards/quiz-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <QuizCard
    questions={[
      { question: '下面哪种云通常预示雷雨？', options: ['卷云', '积雨云', '层云', '高积云'], answer: 1 },
      { question: '气压下降时，天气通常会？', options: ['转晴', '转阴或下雨', '保持不变', '降温结冰'], answer: 1 },
      { question: '风从哪里吹向哪里？', options: ['高压到低压', '低压到高压', '赤道到两极', '海洋到陆地'], answer: 0 },
    ]}
  />
)

export default preview
