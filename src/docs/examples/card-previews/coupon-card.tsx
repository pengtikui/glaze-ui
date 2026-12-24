import { CouponCard } from '@/components/cards/coupon-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CouponCard amount="¥50" condition="满 300 可用" title="秋冬上新券" scope="外套、针织、鞋靴" expires="11 月 30 日到期" />
)

export default preview
