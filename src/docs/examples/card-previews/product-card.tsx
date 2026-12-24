import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import { ProductCard } from '@/components/cards/product-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ProductCard
    name="头戴式降噪耳机"
    price="¥899"
    originalPrice="¥1,099"
    rating={{ score: 4.8, count: '2,304' }}
    colors={[
      { name: '雾蓝', hue: 'sky', media: <FeatureIcon hue="sky" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
      { name: '杏色', hue: 'peach', media: <FeatureIcon hue="peach" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
      { name: '豆绿', hue: 'mint', media: <FeatureIcon hue="mint" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
    ]}
    onAddToCart={(color) => toast({ title: `已加入购物车：${color.name}`, status: 'normal' })}
  />
)

export default preview
