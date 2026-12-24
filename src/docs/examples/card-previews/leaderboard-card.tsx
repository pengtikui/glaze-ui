import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LeaderboardCard
                  tone="white"
                  title="本月贡献榜"
                  entries={[
                    { name: '林一', initials: '林', hue: 'rose', score: '142 PR', sub: '后端' },
                    { name: '周舟', initials: '周', hue: 'aqua', score: '98 PR', sub: '前端' },
                    { name: '陈晨', initials: '陈', hue: 'lemon', score: '76 PR', sub: '基础设施' },
                    { name: '吴越', initials: '吴', hue: 'peach', score: '64 PR', sub: '文档' },
                  ]}
                />
)

export default preview
