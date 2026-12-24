import { TournamentBracketCard } from '@/components/cards/tournament-bracket-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TournamentBracketCard
    title="公司乒乓球赛"
    rounds={[
      {
        name: '四分之一决赛',
        matches: [
          { home: { name: '林悦', hue: 'peach', score: 3 }, away: { name: '许然', hue: 'sky', score: 1 } },
          { home: { name: '陈舟', hue: 'mint', score: 2 }, away: { name: '周宁', hue: 'lilac', score: 3 } },
          { home: { name: '方晓晴', hue: 'rose', score: 3 }, away: { name: '罗一鸣', hue: 'aqua', score: 0 } },
          { home: { name: '宋以宁', hue: 'coral', score: 1 }, away: { name: '贺之舟', hue: 'lemon', score: 3 } },
        ],
      },
      {
        name: '半决赛',
        matches: [
          { home: { name: '林悦', hue: 'peach', score: 3 }, away: { name: '周宁', hue: 'lilac', score: 2 } },
          { home: { name: '方晓晴', hue: 'rose' }, away: { name: '贺之舟', hue: 'lemon' }, time: '今天 18:00' },
        ],
      },
      { name: '决赛', matches: [{ home: { name: '林悦', hue: 'peach' }, time: '周五 18:30' }] },
    ]}
  />
)

export default preview
