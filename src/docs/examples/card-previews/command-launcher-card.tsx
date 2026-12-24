import { CommandLauncherCard } from '@/components/cards/command-launcher-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <CommandLauncherCard
    tone="white"
    title="快捷命令"
    items={[
      { label: '新建流水线', shortcut: '⌘D' },
      { label: '切换到生产集群', shortcut: '⌘P' },
      { label: '导出本月指标', shortcut: '⌘E' },
      { label: '打开诊断助手', shortcut: '⌘I' },
    ]}
    onSelect={(label) => toast({ title: `已执行：${label}`, status: 'info' })}
  />
)

export default preview
