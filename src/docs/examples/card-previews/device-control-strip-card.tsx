import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DeviceControlStripCard
    tone="white"
    title="书房设备"
    devices={[
      { id: '1', label: '屏幕挂灯', description: '4500K', hue: 'peach', defaultChecked: true },
      { id: '2', label: '空气净化', description: '静音档', hue: 'mint', defaultChecked: true },
      { id: '3', label: '桌面音箱', description: '蓝牙待机', hue: 'periwinkle', defaultChecked: false },
    ]}
  />
)

export default preview
