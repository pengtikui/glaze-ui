import { DiskPartitionsCard } from '@/components/cards/disk-partitions-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DiskPartitionsCard
                  tone="white"
                  title="存储卷"
                  volumes={[
                    { name: 'nvme-system', usedGb: 180, totalGb: 512, mount: '/' },
                    { name: 'raid-media', usedGb: 8400, totalGb: 10000, mount: '/mnt/media' },
                    { name: 'ssd-docker', usedGb: 310, totalGb: 512, mount: '/var/lib/docker' },
                  ]}
                />
)

export default preview
