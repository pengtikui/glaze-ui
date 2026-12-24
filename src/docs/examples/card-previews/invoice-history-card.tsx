import { InvoiceHistoryCard } from '@/components/cards/invoice-history-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <InvoiceHistoryCard
    tone="white"
    title="账单发票"
    subtitle="近 4 期"
    invoices={[
      { id: 'INV-2026-11', period: '2026 年 11 月', amount: '¥2,980.00', status: 'normal', statusLabel: '已支付', date: '11-01' },
      { id: 'INV-2026-10', period: '2026 年 10 月', amount: '¥2,980.00', status: 'normal', statusLabel: '已支付', date: '10-01' },
      { id: 'INV-2026-09', period: '2026 年 9 月', amount: '¥2,480.00', status: 'normal', statusLabel: '已支付', date: '09-01' },
      { id: 'INV-2026-08', period: '2026 年 8 月', amount: '¥2,480.00', status: 'warning', statusLabel: '待开票', date: '08-01' },
    ]}
    onDownload={(id) => toast({ title: `正在下载 ${id}.pdf`, status: 'info' })}
  />
)

export default preview
