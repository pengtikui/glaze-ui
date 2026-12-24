import { ServerResourceCard } from '@/components/cards/server-resource-card'
import { StatusPill } from '@/components/ui/status-pill'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ServerResourceCard
    tone="white"
    nodeName="k8s-worker-02"
    description="8 核 · 32 GB · 上海 A 区"
    status={<StatusPill status="normal" size="sm">运行中</StatusPill>}
    metrics={[
      { label: 'CPU', value: 38, detail: '3 / 8 核' },
      { label: '内存', value: 84, detail: '26.9 / 32 GB' },
      { label: '磁盘', value: 49, detail: '245 / 500 GB' },
    ]}
  />
)

export default preview
