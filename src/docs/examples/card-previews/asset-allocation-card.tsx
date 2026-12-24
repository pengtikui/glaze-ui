import { AssetAllocationCard } from '@/components/cards/asset-allocation-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AssetAllocationCard
    tone="white"
    title="资产配置"
    total="128.64万"
    totalLabel="总资产（元）"
    assets={[
      { name: 'A 股', value: 52.8, amount: '52.80万', hue: 'periwinkle', delta: '+2.4%' },
      { name: '港股', value: 21.36, amount: '21.36万', hue: 'aqua', delta: '-0.8%' },
      { name: '美股', value: 18.72, amount: '18.72万', hue: 'sky', delta: '+1.6%' },
      { name: '公募基金', value: 16.4, amount: '16.40万', hue: 'peach', delta: '+0.5%' },
      { name: '债券', value: 12.86, amount: '12.86万', hue: 'lilac', delta: '+0.1%' },
      { name: '现金', value: 6.5, amount: '6.50万', hue: 'lemon' },
    ]}
  />
)

export default preview
