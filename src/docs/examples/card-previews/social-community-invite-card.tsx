import { SocialCommunityInviteCard } from '@/components/cards/social-community-invite-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialCommunityInviteCard
    platform="discord"
    communityName="独立开发者社区"
    subtitle="每周四 20:00 语音分享"
    onlineCount="348 在线"
    memberCount="12.4K 成员"
    members={[
      { label: '林', hue: 'sky' },
      { label: '周', hue: 'rose' },
      { label: '陈', hue: 'mint' },
      { label: '许', hue: 'peach' },
    ]}
    tone="periwinkle"
    onJoinChange={(j) => toast({ title: j ? '已加入' : '已退出', status: 'normal' })}
  />
)

export default preview
