import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import type { CardPreview } from '@/docs/examples/types'

// One array per week, oldest first; seven contribution levels from 0 (none) to 4 (most)
const CONTRIBUTION_WEEKS = [
  [0, 2, 0, 0, 0, 0, 0],
  [1, 0, 2, 1, 0, 1, 4],
  [1, 0, 3, 0, 0, 0, 0],
  [3, 2, 2, 4, 1, 0, 2],
  [3, 4, 3, 1, 1, 4, 2],
  [4, 3, 1, 1, 0, 1, 2],
  [0, 2, 0, 2, 0, 1, 0],
  [2, 1, 3, 1, 1, 0, 2],
  [0, 4, 4, 2, 2, 2, 1],
  [1, 1, 1, 2, 0, 3, 1],
  [3, 1, 0, 4, 0, 1, 2],
  [3, 0, 0, 2, 4, 3, 0],
  [2, 1, 2, 1, 0, 2, 3],
  [0, 0, 0, 2, 4, 3, 1],
  [3, 2, 4, 1, 0, 3, 0],
  [0, 0, 0, 1, 0, 3, 4],
  [1, 1, 0, 0, 1, 3, 0],
  [2, 0, 4, 1, 0, 1, 3],
]

const preview: CardPreview = ({ toast }) => (
  <SocialGithubContribCard
    username="pengtikui"
    subtitle="132 个仓库 · 上海"
    totalCommits="1,428"
    streak="连续 42 天"
    stars="4.6K"
    weeks={CONTRIBUTION_WEEKS}
    languages={[
      { name: 'TypeScript', percent: 68, hue: 'sky' },
      { name: 'CSS', percent: 20, hue: 'lilac' },
      { name: 'Rust', percent: 12, hue: 'peach' },
    ]}
    tone="white"
    onFollowChange={(f) => toast({ title: f ? '已关注 @pengtikui' : '已取消关注', status: 'normal' })}
  />
)

export default preview
