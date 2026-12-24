import { SocialPostHighlightCard } from '@/components/cards/social-post-highlight-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialPostHighlightCard
    platform="x"
    author="林墨 Linmo"
    handle="@linmo_ui"
    timestamp="2 小时前"
    content="新视频发了：用一个周末把个人主页重做了一遍，过程和踩过的坑都在里面，欢迎来看。"
    pinned
    likes={1284}
    replies="96"
    reposts="312"
    views="48.2K"
    tone="sky"
    onLikeChange={(liked) => toast({ title: liked ? '已点赞' : '已取消点赞', status: 'info' })}
  />
)

export default preview
