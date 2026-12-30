import { ReceivingScanCard } from '@/components/cards/receiving-scan-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ReceivingScanCard
    supplier="恒信包装"
    deliveryNo="ASN-20417"
    items={[
      { sku: 'BOX-05', name: '五层瓦楞纸箱', expected: 20, received: 20 },
      { sku: 'WRP-12', name: '气泡膜', expected: 8, received: 6 },
      { sku: 'TAP-48', name: '封箱胶带', expected: 4, received: 5 },
      { sku: 'PAP-30', name: '防潮纸', expected: 6, received: 0 },
    ]}
    onFinish={() => toast({ title: '收货单已提交', status: 'normal' })}
  />
)

export default preview
