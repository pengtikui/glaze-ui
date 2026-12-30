import { ControlChartCard } from '@/components/cards/control-chart-card'
import type { CardPreview } from '@/docs/examples/types'

const VALUES = [12.01, 11.98, 12.03, 12.0, 11.96, 12.02, 12.05, 12.01, 11.97, 12.04, 12.06, 12.11, 12.03, 11.99, 12.0, 11.95, 12.02, 12.04]

const preview: CardPreview = () => (
  <ControlChartCard
    title="轴承外径"
    unit="mm"
    target={12}
    limits={[11.92, 12.08]}
    samples={VALUES.map((value, i) => ({ label: `${8 + Math.floor(i / 2)}:${i % 2 ? '30' : '00'}`, value }))}
  />
)

export default preview
