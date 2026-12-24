import { ProfileCard } from '@/components/cards/profile-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ProfileCard
    tone="white"
    name="林墨"
    handle="@linmo.design"
    initials="林"
    avatarHue="periwinkle"
    verified
    status="normal"
    statusLabel="在线"
    bio="独立设计师，做界面也写代码，偶尔录视频。"
    location="上海 · UTC+8"
    tags={['界面设计', 'React', '开源']}
    profileUrl="https://linmo.design"
    onFollowChange={(f) => toast({ title: f ? '已关注林墨' : '已取消关注', status: 'normal' })}
    onShare={(url) => toast({ title: '已复制主页链接', description: url, status: 'info' })}
  />
)

export default preview
