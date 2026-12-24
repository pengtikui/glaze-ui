import { SocialMilestoneFeedCard } from '@/components/cards/social-milestone-feed-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialMilestoneFeedCard
    title="里程碑"
    summary="近 90 天"
    tone="white"
    milestones={[
      { id: 'm1', platform: 'bilibili', title: '粉丝破 10 万', metric: '100K 粉', date: '11月24日' },
      { id: 'm2', platform: 'xiaohongshu', title: '配色教程上热门', metric: '12.4W 赞', date: '11月12日' },
      { id: 'm3', platform: 'github', title: '开源项目登上周榜', metric: '4.6K ★', date: '10月29日' },
      { id: 'm4', platform: 'youtube', title: '单条视频播放破 10 万', metric: '108K 播', date: '10月14日' },
      { id: 'm5', platform: 'xiaoyuzhou', title: '播客订阅破 3 万', metric: '31.2K 订', date: '09月28日' },
    ]}
    onSelect={(item) => toast({ title: item.title, description: item.metric, status: 'normal' })}
  />
)

export default preview
