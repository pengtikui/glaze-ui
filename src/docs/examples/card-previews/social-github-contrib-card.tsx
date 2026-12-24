import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialGithubContribCard
    username="pengtikui"
    subtitle="132 个仓库 · 上海"
    totalCommits="1,428"
    streak="连续 42 天"
    stars="4.6K"
    tone="white"
    onFollowChange={(f) => toast({ title: f ? '已关注 @pengtikui' : '已取消关注', status: 'normal' })}
  />
)

export default preview
