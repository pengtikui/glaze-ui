import { NpsScoreCard } from '@/components/cards/nps-score-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <NpsScoreCard
    tone="white"
    title="Q4 客户净推荐值"
    score={62}
    delta="+6"
    deltaStatus="normal"
    responses={1284}
    promoters={71}
    passives={20}
    detractors={9}
  />
)

export default preview
