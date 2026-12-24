import { QuickNoteCard } from '@/components/cards/quick-note-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <QuickNoteCard tone="lemon" tag="工作台" defaultValue="周五前把报价单发给客户，记得附上去年的合同。" />
)

export default preview
