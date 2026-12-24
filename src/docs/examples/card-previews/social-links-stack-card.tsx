import { SocialLinksStackCard } from '@/components/cards/social-links-stack-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialLinksStackCard
    name="林墨 Linmo"
    handle="@linmo.design"
    initials="林"
    avatarHue="lilac"
    verified
    tone="white"
    links={[
      { id: 'l1', title: '开源项目', subtitle: 'GitHub · 132 个仓库', platform: 'github', badge: '4.6K ★' },
      { id: 'l2', title: 'B站频道', subtitle: '每周五更新', platform: 'bilibili', badge: '92.4K' },
      { id: 'l3', title: '小红书', subtitle: '配色和版式笔记', platform: 'xiaohongshu', badge: 'HOT' },
      { id: 'l4', title: '小宇宙播客', subtitle: 'EP.28 独立创作者访谈', platform: 'xiaoyuzhou', badge: 'NEW' },
      { id: 'l5', title: '知识星球', subtitle: '答疑和作品点评', platform: 'zsxq', badge: '3.2K' },
    ]}
    socialBar={['x', 'github', 'bilibili', 'xiaohongshu', 'wechat']}
    onLinkClick={(item) => toast({ title: `正在打开 ${item.title}`, status: 'info' })}
    onSocialClick={(p) => toast({ title: `正在打开 ${p}`, status: 'info' })}
  />
)

export default preview
