import { QuickSettingsCard } from '@/components/cards/quick-settings-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <QuickSettingsCard
                  tone="white"
                  title="偏好设置"
                  settings={[
                    { id: '1', label: '自动深色模式', desc: '日落后开启', hue: 'periwinkle', defaultChecked: true },
                    { id: '2', label: '减弱动态效果', desc: '跟随系统设置', hue: 'sky', defaultChecked: false },
                    { id: '3', label: '错误自动上报', desc: '匿名发送诊断信息', hue: 'mint', defaultChecked: true },
                    { id: '4', label: '测试版功能', desc: '已开启 2 项', hue: 'peach', defaultChecked: true },
                  ]}
                />
)

export default preview
