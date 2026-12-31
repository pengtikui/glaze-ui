import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import type { CardPreview } from '@/docs/examples/types'

// One array per week, oldest first; seven contribution levels from 0 (none) to 4 (most)
const CONTRIBUTION_WEEKS = Array.from({ length: 52 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const noise = Math.abs(Math.sin(week * 12.9898 + day * 78.233) * 43758.5453) % 1
    const level = Math.floor(noise * (day < 5 ? 5 : 3.5) * (0.7 + 0.3 * Math.cos((51 - week) / 5)))
    return week > 45 ? Math.max(1, level) : level
  }),
)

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
