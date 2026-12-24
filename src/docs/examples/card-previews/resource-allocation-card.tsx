import { ResourceAllocationCard } from '@/components/cards/resource-allocation-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ResourceAllocationCard
                  tone="white"
                  title="算力配额"
                  teams={[
                    { name: '核心平台', share: 40, hue: 'periwinkle', members: ['林', '陆'], quota: '128C' },
                    { name: 'AI 实验室', share: 30, hue: 'lilac', members: ['周'], quota: '8 GPU' },
                    { name: '数据工程', share: 20, hue: 'aqua', members: ['陈'], quota: '64C' },
                    { name: '测试环境', share: 10, hue: 'peach', members: ['吴'], quota: '32C' },
                  ]}
                />
)

export default preview
