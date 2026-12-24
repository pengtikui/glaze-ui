import { ServiceStatusMatrixCard } from '@/components/cards/service-status-matrix-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ServiceStatusMatrixCard
                  tone="white"
                  title="服务可用性"
                  services={[
                    { name: '身份认证', region: '全球', uptime: '100%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
                    { name: '消息推送', region: '亚太', uptime: '99.95%', status: 'normal', bars: [1, 1, 1, 1, 0, 1, 1, 1, 1, 1] },
                  ]}
                />
)

export default preview
