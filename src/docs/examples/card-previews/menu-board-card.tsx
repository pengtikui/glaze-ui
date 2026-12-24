import { MenuBoardCard } from '@/components/cards/menu-board-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => (
  <MenuBoardCard
    title="巷口小馆"
    meta="11:00–21:30"
    picture={SCENES.noodles}
    sections={[
      {
        name: '面',
        items: [
          { name: '红烧牛肉面', price: 32 },
          { name: '藤椒鸡丝面', price: 26, spicy: true },
          { name: '菌菇清汤面', price: 24, vegetarian: true },
          { name: '葱油拌面', price: 18, vegetarian: true },
        ],
      },
      {
        name: '小菜',
        items: [
          { name: '拍黄瓜', price: 12, vegetarian: true },
          { name: '口水鸡', price: 28, spicy: true },
          { name: '桂花糖藕', price: 16, soldOut: true },
          { name: '溏心蛋', price: 6 },
        ],
      },
      {
        name: '喝的',
        items: [
          { name: '冰豆浆', price: 8 },
          { name: '酸梅汤', price: 10 },
          { name: '热黄酒', price: 22 },
        ],
      },
    ]}
  />
)

export default preview
