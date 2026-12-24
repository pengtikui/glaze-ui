import { LineTrendCard } from '@/components/cards/line-trend-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LineTrendCard
    tone="white"
    title="API P99 延迟"
    currentValue="18 ms"
    targetValue={25}
    targetLabel="SLA 上限"
    status="normal"
    statusLabel="达标"
    xKey="t"
    data={[
      { t: '08:00', p99: 16, p50: 7 },
      { t: '10:00', p99: 22, p50: 9 },
      { t: '12:00', p99: 24, p50: 10 },
      { t: '14:00', p99: 19, p50: 8 },
      { t: '16:00', p99: 18, p50: 8 },
    ]}
    series={[
      { dataKey: 'p99', label: 'P99 延迟', hue: 'periwinkle', unit: 'ms' },
      { dataKey: 'p50', label: 'P50 延迟', hue: 'aqua', unit: 'ms', dashed: true },
    ]}
  />
)

export default preview
