import { SocialFollowerCard } from '@/components/cards/social-follower-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialFollowerCard
    platform="youtube"
    handle="@LinmoDev"
    followers="58.9K"
    delta="+2.4K"
    verified
    showBell
    trendBars={[38, 52, 46, 68, 74, 86, 100]}
    tone="white"
    onFollowChange={(f) =>
      toast({ title: f ? '已订阅 @LinmoDev' : '已取消订阅', status: f ? 'normal' : 'info' })
    }
  />
)

export default preview
