import { BarListCard } from '@/components/cards/bar-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BarListCard
                  tone="white"
                  label="容器内存占用"
                  bigValue="9.3"
                  bigUnit="GB"
                  subtitle="共 32 GB"
                  items={[
                    { label: 'Immich', value: '3.8 GB', percent: 78 },
                    { label: 'Jellyfin', value: '2.6 GB', percent: 56 },
                    { label: 'Postgres', value: '1.8 GB', percent: 40 },
                    { label: 'Grafana', value: '1.1 GB', percent: 26 },
                  ]}
                />
)

export default preview
