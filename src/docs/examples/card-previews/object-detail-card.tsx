import { HardDrivesIcon } from '@phosphor-icons/react'
import { ObjectDetailCard } from '@/components/cards/object-detail-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ObjectDetailCard
                  tone="white"
                  name="DS920+ 主存储"
                  subtitle="10.10.10.20 · DSM 7.2"
                  status="normal"
                  icon={<HardDrivesIcon size={20} weight="duotone" />}
                  iconHue="sky"
                  fields={[
                    { label: '阵列', value: 'RAID 5' },
                    { label: '运行', value: '48 天' },
                    { label: '温度', value: '38°C' },
                    { label: '容量', value: '12.4 / 16 TB' },
                  ]}
                />
)

export default preview
