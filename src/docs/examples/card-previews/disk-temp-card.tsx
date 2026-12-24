import { DiskTempCard } from '@/components/cards/disk-temp-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DiskTempCard tone="coral" label="SSD 温度" tempC={48} maxC={75} device="NVMe 2TB" />
)

export default preview
