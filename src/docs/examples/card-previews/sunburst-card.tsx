import { SunburstCard } from '@/components/cards/sunburst-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SunburstCard
    title="家庭支出"
    totalLabel="12 月"
    valueFormatter={(value) => `¥${value.toLocaleString()}`}
    data={[
      { name: '住房', hue: 'periwinkle', children: [{ name: '房贷', value: 6200 }, { name: '物业水电', value: 1180 }] },
      { name: '吃饭', hue: 'peach', children: [{ name: '买菜', value: 1860 }, { name: '外出就餐', value: 1420 }, { name: '咖啡', value: 360 }] },
      { name: '出行', hue: 'aqua', children: [{ name: '地铁', value: 420 }, { name: '加油', value: 780 }] },
      { name: '孩子', hue: 'rose', children: [{ name: '课程', value: 2400 }, { name: '玩具', value: 350 }] },
    ]}
  />
)

export default preview
