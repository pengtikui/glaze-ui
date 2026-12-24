import { PostcardCard } from '@/components/cards/postcard-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => (
  <PostcardCard
    picture={SCENES.lake}
    stamp={SCENES.flowers}
    alt="湖上的帆船"
    message="风很大，帽子差点飞进湖里。下次带你来。"
    from="小满"
    to={['林悦 收', '上海市徐汇区', '天平路 88 号']}
    place="大理"
    date="12.18"
  />
)

export default preview
