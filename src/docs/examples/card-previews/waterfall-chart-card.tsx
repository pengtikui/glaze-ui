import { WaterfallChartCard } from '@/components/cards/waterfall-chart-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WaterfallChartCard
    tone="white"
    title="Q4 ARR 净增拆解"
    subtitle="单位：万元"
    delta="+¥148万"
    deltaStatus="normal"
    totalHue="periwinkle"
    yTickFormatter={(v) => `¥${v}万`}
    valueFormatter={(v, kind) =>
      kind === 'total' ? `¥${v}万` : `${v > 0 ? '+' : ''}¥${v}万`
    }
    data={[
      { label: '期初 ARR', value: 620, isTotal: true },
      { label: '新签客户', value: 186 },
      { label: '增购升级', value: 74 },
      { label: '降级缩容', value: -38 },
      { label: '客户流失', value: -74 },
      { label: '期末 ARR', isTotal: true },
    ]}
  />
)

export default preview
