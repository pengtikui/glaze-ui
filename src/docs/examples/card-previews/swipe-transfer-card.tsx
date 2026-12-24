import { SwipeTransferCard } from '@/components/cards/swipe-transfer-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SwipeTransferCard
    recipient="许清禾"
    initials="许"
    hue="rose"
    account="招商银行 · 尾号 6042"
    amount="¥1,280.00"
    onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1200))}
  />
)

export default preview
