import { NutritionCard } from '@/components/cards/nutrition-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <NutritionCard
    calories={1320}
    goal={1900}
    nutrients={[
      { label: '蛋白质', value: 72, goal: 110, hue: 'accent' },
      { label: '碳水', value: 148, goal: 210, hue: 'peach' },
      { label: '脂肪', value: 41, goal: 60, hue: 'aqua' },
    ]}
    meals={[
      { name: '早餐', items: '燕麦牛奶、水煮蛋', calories: 410 },
      { name: '午餐', items: '鸡胸沙拉、全麦面包', calories: 620 },
      { name: '加餐', items: '苹果、混合坚果', calories: 290 },
    ]}
  />
)

export default preview
