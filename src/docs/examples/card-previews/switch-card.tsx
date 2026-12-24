import DatabaseIcon from 'kubai-icons-react/icons/database'
import { SwitchCard } from '@/components/cards/switch-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ demoSwitch, setDemoSwitch }) => (
  <SwitchCard
                  tone="white"
                  title="夜间备份"
                  description={demoSwitch ? '已启用 · 03:00' : '已暂停'}
                  checked={demoSwitch}
                  onCheckedChange={setDemoSwitch}
                  icon={<DatabaseIcon />}
                  iconHue="mint"
                />
)

export default preview
