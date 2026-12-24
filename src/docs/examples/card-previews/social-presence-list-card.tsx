import { SocialPresenceListCard } from '@/components/cards/social-presence-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialPresenceListCard
    title="各平台状态"
    overallStatus="normal"
    overallLabel="4 个在线"
    tone="white"
    accounts={[
      { id: 'p1', platform: 'bilibili', handle: '林墨Design', status: 'error', statusText: '直播中 · 写代码', followers: '92.4K' },
      { id: 'p2', platform: 'github', handle: '@pengtikui', status: 'normal', statusText: '刚推送 3 个提交', followers: '38.1K' },
      { id: 'p3', platform: 'netease-music', handle: '林墨的歌单', status: 'info', statusText: '正在听 · 夜航星', followers: '4.2K' },
      { id: 'p4', platform: 'discord', handle: 'linmo#0420', status: 'normal', statusText: '在线', followers: '6.2K' },
      { id: 'p5', platform: 'xiaohongshu', handle: '@林墨聊设计', status: 'warning', statusText: '28 分钟前发布笔记', followers: '68.5K' },
    ]}
    onAccountClick={(acc) => toast({ title: `${acc.handle} · ${acc.statusText}`, status: 'info' })}
  />
)

export default preview
