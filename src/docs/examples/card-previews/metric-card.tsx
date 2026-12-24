import { WifiHighIcon } from '@phosphor-icons/react'
import { MetricCard } from '@/components/cards/metric-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MetricCard tone="sky" label="今日请求" value="48.2" unit="k" icon={<WifiHighIcon size={18} />} />
)

export default preview
