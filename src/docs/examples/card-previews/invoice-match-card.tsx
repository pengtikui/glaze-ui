import { InvoiceMatchCard } from '@/components/cards/invoice-match-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <InvoiceMatchCard
    supplier="恒信包装"
    invoiceNo="INV-24419 · PO-1086"
    lines={[
      { name: '五层瓦楞纸箱', ordered: { quantity: 500, price: 6 }, received: 500, invoiced: { quantity: 500, price: 6 } },
      { name: '气泡膜', ordered: { quantity: 40, price: 85 }, received: 36, invoiced: { quantity: 40, price: 85 } },
      { name: '封箱胶带', ordered: { quantity: 120, price: 9 }, received: 120, invoiced: { quantity: 120, price: 11 } },
      { name: '防潮纸', ordered: { quantity: 60, price: 28 }, received: 60, invoiced: { quantity: 60, price: 28 } },
    ]}
    onApprove={(payable) => toast({ title: `已提交付款 ¥${payable.toLocaleString('en-US')}`, status: 'normal' })}
    onReturn={() => toast({ title: '已退回恒信包装', status: 'info' })}
  />
)

export default preview
