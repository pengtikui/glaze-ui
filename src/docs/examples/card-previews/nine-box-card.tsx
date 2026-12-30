import { NineBoxCard } from '@/components/cards/nine-box-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <NineBoxCard
    title="门店店长盘点"
    people={[
      { id: 'fang', name: '方晓晴', initials: '方', hue: 'peach', performance: 2, potential: 2 },
      { id: 'he', name: '贺之舟', initials: '贺', hue: 'sky', performance: 1, potential: 2 },
      { id: 'song', name: '宋以宁', initials: '宋', hue: 'mint', performance: 1, potential: 1 },
      { id: 'luo', name: '罗一鸣', initials: '罗', hue: 'lilac', performance: 1, potential: 1 },
      { id: 'xu', name: '许安然', initials: '许', hue: 'rose', performance: 2, potential: 1 },
      { id: 'lin', name: '林书瑶', initials: '林', hue: 'aqua', performance: 2, potential: 0 },
      { id: 'zhou', name: '周亦凡', initials: '周', hue: 'lemon', performance: 1, potential: 0 },
      { id: 'chen', name: '陈屿', initials: '陈', hue: 'coral', performance: 0, potential: 1 },
    ]}
  />
)

export default preview
