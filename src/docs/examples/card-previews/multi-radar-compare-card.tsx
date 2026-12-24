import { MultiRadarCompareCard } from '@/components/cards/multi-radar-compare-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MultiRadarCompareCard
                  tone="white"
                  title="版本能力对比"
                  angleKey="dim"
                  data={[
                    { dim: '性能', cur: 95, base: 76 },
                    { dim: '稳定性', cur: 96, base: 70 },
                    { dim: '安全', cur: 92, base: 74 },
                    { dim: '易用性', cur: 94, base: 80 },
                    { dim: '扩展性', cur: 90, base: 72 },
                    { dim: '文档', cur: 88, base: 68 },
                  ]}
                  series={[
                    { dataKey: 'cur', label: 'v2.0', hue: 'periwinkle', unit: '分' },
                    { dataKey: 'base', label: '行业基准', hue: 'aqua', unit: '分', fillOpacity: 0.14 },
                  ]}
                />
)

export default preview
