import { DistributionBarCard } from '@/components/cards/distribution-bar-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DistributionBarCard
                  tone="white"
                  title="磁盘占用"
                  summary="已用 11.4 TB"
                  segments={[
                    { name: '影音库', percent: 46, color: 'var(--glaze-lilac-500)' },
                    { name: '照片备份', percent: 28, color: 'var(--glaze-rose-500)' },
                    { name: '容器镜像', percent: 16, color: 'var(--glaze-sky-500)' },
                    { name: '其他', percent: 10, color: 'var(--glaze-n100)' },
                  ]}
                />
)

export default preview
