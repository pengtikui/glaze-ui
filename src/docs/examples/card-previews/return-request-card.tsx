import ScarfIcon from 'kubai-icons-react/icons/scarf'
import ShirtIcon from 'kubai-icons-react/icons/shirt'
import SockIcon from 'kubai-icons-react/icons/sock'
import { ReturnRequestCard } from '@/components/cards/return-request-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ReturnRequestCard
    orderNo="20261014-3382"
    defaultPicked={['shirt']}
    shipping={10}
    items={[
      { id: 'shirt', name: '亚麻衬衫', variant: '米白 M', price: 259, quantity: 1, picture: <FeatureIcon hue="sky" size="md"><ShirtIcon /></FeatureIcon> },
      { id: 'sock', name: '羊毛袜', variant: '炭灰', price: 39, quantity: 3, picture: <FeatureIcon hue="peach" size="md"><SockIcon /></FeatureIcon> },
      { id: 'scarf', name: '格纹围巾', variant: '酒红', price: 189, quantity: 1, picture: <FeatureIcon hue="rose" size="md"><ScarfIcon /></FeatureIcon> },
    ]}
    reasons={['尺码不合适', '颜色有差别', '质量问题', '不想要了']}
    onSubmit={({ refund }) => toast({ title: `退款 ¥${refund} 审核中`, status: 'normal' })}
  />
)

export default preview
