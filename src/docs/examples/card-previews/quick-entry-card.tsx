import FileTextIcon from 'kubai-icons-react/icons/file-text'
import { QuickEntryCard } from '@/components/cards/quick-entry-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <QuickEntryCard
                  tone="lilac"
                  title="接口文档"
                  subtitle="42 个接口 · 昨天更新"
                  icon={<FileTextIcon />}
                  onClick={() => toast({ title: '已打开接口文档', status: 'info' })}
                />
)

export default preview
