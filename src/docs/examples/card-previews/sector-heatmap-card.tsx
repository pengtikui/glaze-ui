import { SectorHeatmapCard } from '@/components/cards/sector-heatmap-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SectorHeatmapCard
    tone="white"
    title="板块涨跌"
    sectors={[
      { name: '半导体', changePct: 3.42, weight: 2 },
      { name: '白酒', changePct: 1.86, weight: 2 },
      { name: '新能源车', changePct: -2.18 },
      { name: '银行', changePct: 0.42 },
      { name: '人工智能', changePct: 2.65 },
      { name: '医药生物', changePct: -0.87 },
      { name: '证券', changePct: 1.24 },
      { name: '煤炭', changePct: -1.52 },
      { name: '房地产', changePct: -3.05 },
      { name: '军工', changePct: 0.76 },
    ]}
  />
)

export default preview
