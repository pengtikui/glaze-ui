import { ForecastAlertCard } from '@/components/cards/forecast-alert-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ForecastAlertCard
    title="API 调用配额"
    usageText="78.4 / 100 万次"
    alertLabel="预计 5 天后超限"
    limit={100}
    todayPoint="20日"
    data={[
      { label: '10日', actual: 32 },
      { label: '15日', actual: 54 },
      { label: '20日', actual: 78.4, forecast: 78.4 },
      { label: '25日', forecast: 102 },
      { label: '30日', forecast: 126 },
    ]}
  />
)

export default preview
