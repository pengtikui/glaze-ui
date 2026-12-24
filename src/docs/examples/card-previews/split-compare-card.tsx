import { SplitCompareCard } from '@/components/cards/split-compare-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SplitCompareCard
    tone="white"
    left={{
      badge: '稳定版 v4.11',
      badgeHue: 'sky',
      title: '主集群',
      status: 'normal',
      statusLabel: '90% 流量',
      metrics: [
        { label: 'P99 延迟', value: '24ms' },
        { label: '错误率', value: '0.02%' },
        { label: 'CPU 均值', value: '52%' },
      ],
      snippet: 'protocol: http2\npool_size: 128\nkeepalive: 30s',
    }}
    right={{
      badge: '灰度 v4.12',
      badgeHue: 'mint',
      title: '灰度集群',
      status: 'normal',
      statusLabel: '10% 流量',
      metrics: [
        { label: 'P99 延迟', value: '18ms' },
        { label: '错误率', value: '0.00%' },
        { label: 'CPU 均值', value: '41%' },
      ],
      snippet: 'protocol: http3-quic\npool_size: 256\nkeepalive: 60s',
    }}
  />
)

export default preview
