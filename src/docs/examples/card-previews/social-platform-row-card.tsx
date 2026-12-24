import { SocialPlatformRowCard } from '@/components/cards/social-platform-row-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialPlatformRowCard
    title="全平台粉丝"
    totalFollowers="248.6K"
    totalDelta="+7.4%"
    tone="white"
    platforms={[
      { id: 'bili', platform: 'bilibili', followers: '92.4K', delta: '+8.2%' },
      { id: 'xhs', platform: 'xiaohongshu', followers: '68.5K', delta: '+11%' },
      { id: 'x', platform: 'x', followers: '49.6K', delta: '+4.1%' },
      { id: 'gh', platform: 'github', followers: '38.1K', delta: '+5.2%' },
    ]}
    onPlatformClick={(item) => toast({ title: `打开 ${item.label ?? item.platform} 主页`, description: `${item.followers} 粉丝`, status: 'info' })}
  />
)

export default preview
