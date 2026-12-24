import { ScoreboardCard } from '@/components/cards/scoreboard-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ScoreboardCard
    home={{ name: '江湾联队', score: 2, hue: 'coral' }}
    away={{ name: '北岸青年', score: 1, hue: 'sky' }}
    clock="67:20"
    competition="业余联赛 第 9 轮"
    events={[
      { side: 'home', time: "12'", player: '许然' },
      { side: 'away', time: "38'", player: '贺之舟' },
      { side: 'home', time: "61'", player: '陈舟' },
    ]}
  />
)

export default preview
