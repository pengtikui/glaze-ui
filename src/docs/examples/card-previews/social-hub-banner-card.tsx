import { SocialHubBannerCard } from '@/components/cards/social-hub-banner-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialHubBannerCard
    name="林墨 Linmo"
    handle="@linmo.design"
    bio="独立设计师，做界面也写代码，各平台同步更新。"
    initials="林"
    avatarHue="periwinkle"
    verified
    location="上海 · 远程"
    tags={['界面设计', '开源', '视频']}
    status="normal"
    statusLabel="在线"
    totalAudience="312.6K"
    audienceDelta="+8.4% / 30 天"
    profileUrl="https://linmo.design"
    tone="white"
    platforms={[
      { id: 'h1', platform: 'bilibili', handle: '林墨Design', followers: '92.4K', delta: '+8.2%', status: 'error', statusText: '直播中' },
      { id: 'h2', platform: 'xiaohongshu', handle: '@林墨聊设计', followers: '68.5K', delta: '+11%', status: 'normal', statusText: '刚更新' },
      { id: 'h3', platform: 'youtube', handle: '@LinmoDev', followers: '58.9K', delta: '+9.4%', status: 'normal', statusText: '周更' },
      { id: 'h4', platform: 'x', name: 'X (Twitter)', handle: '@linmo_ui', followers: '49.6K', delta: '+4.1%', status: 'normal', statusText: '活跃' },
      { id: 'h5', platform: 'github', handle: 'pengtikui', followers: '38.1K', delta: '+5.2%', status: 'normal', statusText: '刚提交' },
      { id: 'h6', platform: 'wechat-mp', handle: '林墨设计工程', followers: '24.8K', delta: '+6.0%', status: 'info', statusText: '每周五' },
      { id: 'h7', platform: 'xiaoyuzhou', handle: '设计电波 FM', followers: '31.2K', delta: '+14%', status: 'info', statusText: '新单集' },
      { id: 'h8', platform: 'figma', handle: '@linmo', followers: '19.4K', delta: '+7.1%', status: 'normal', statusText: '新文件' },
    ]}
    onPlatformClick={(item) => toast({ title: `打开 ${item.name ?? item.platform}`, description: `${item.handle} · ${item.followers}`, status: 'info' })}
    onShare={(url) => toast({ title: '已复制主页链接', description: url, status: 'info' })}
    onFollowChange={(f) => toast({ title: f ? '已关注林墨' : '已取消关注', status: 'normal' })}
  />
)

export default preview
