import { RankChangesCard } from '@/components/cards/rank-changes-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RankChangesCard
    title="门店销售名次"
    periods={['5 月', '6 月', '7 月', '8 月', '9 月', '10 月']}
    series={[
      { name: '静安店', ranks: [1, 1, 2, 2, 3, 3] },
      { name: '徐汇店', ranks: [2, 3, 1, 1, 1, 2] },
      { name: '虹桥店', ranks: [6, 5, 5, 3, 2, 1] },
      { name: '五角场店', ranks: [3, 2, 3, 4, 4, 5] },
      { name: '陆家嘴店', ranks: [4, 4, 4, 5, 6, 6] },
      { name: '七宝店', ranks: [5, 6, 6, 6, 5, 4] },
    ]}
  />
)

export default preview
