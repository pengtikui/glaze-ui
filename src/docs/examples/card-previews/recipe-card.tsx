import { RecipeCard } from '@/components/cards/recipe-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => (
  <RecipeCard
    picture={SCENES.dish}
    name="溏心蛋沙拉"
    minutes={15}
    servings={2}
    ingredients={[
      { name: '鸡蛋', amount: 2, unit: '个' },
      { name: '生菜', amount: 150, unit: '克' },
      { name: '小番茄', amount: 8, unit: '颗' },
      { name: '海盐' },
    ]}
  />
)

export default preview
