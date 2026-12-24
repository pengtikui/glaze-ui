import { SocialVideoDropCard } from '@/components/cards/social-video-drop-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialVideoDropCard
    platform="bilibili"
    title="周末重做个人主页：从草图到上线"
    subtitle="EP.42 · 设计与前端"
    duration="18:42"
    views="84.2K 播放"
    likes="6.4K"
    publishedAt="昨天更新"
    tone="white"
    onPlay={() => toast({ title: '正在打开 B站 视频', status: 'info' })}
    onSubscribeChange={(s) => toast({ title: s ? '已关注 UP 主' : '已取消关注', status: 'normal' })}
  />
)

export default preview
