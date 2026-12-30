import { SalesForecastCard } from '@/components/cards/sales-forecast-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SalesForecastCard
    title="华东区业绩预测"
    period="第四季度"
    quota={3600000}
    layers={[
      { label: '已成交', amount: 1860000, deals: 14 },
      { label: '有把握', amount: 1120000, deals: 6 },
      { label: '有机会', amount: 940000, deals: 9 },
    ]}
  />
)

export default preview
