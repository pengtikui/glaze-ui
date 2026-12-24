import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <CommandPaletteBarCard
                  tone="ink"
                  quickActions={[
                    { label: '新建工单', shortcut: '⌘N' },
                    { label: '切换主题', shortcut: '⌘T' },
                    { label: '导出报表', shortcut: '⌘E' },
                  ]}
                  onAction={(label) => toast({ title: `已执行：${label}`, status: 'info' })}
                />
)

export default preview
