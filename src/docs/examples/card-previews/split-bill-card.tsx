import { SplitBillCard } from '@/components/cards/split-bill-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SplitBillCard
    title="周五聚餐"
    subtitle="10 月 16 日 · 顺和小馆"
    people={[
      { name: '林听雨', initials: '林', amount: 128, paid: true, hue: 'sky' },
      { name: '陈屿', initials: '陈', amount: 128, paid: true, hue: 'mint' },
      { name: '苏木', initials: '苏', amount: 96, paid: true, hue: 'peach' },
      { name: '何远山', initials: '何', amount: 128, hue: 'lilac' },
      { name: '白小满', initials: '白', amount: 96, hue: 'rose' },
    ]}
    onRemind={(p) => toast({ title: `已提醒${p.name}`, status: 'normal' })}
  />
)

export default preview
