import { SupportTicketCard } from '@/components/cards/support-ticket-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SupportTicketCard
    ticketNo="#20418"
    subject="导出的对账单缺少 9 月最后两天的数据"
    customer={{ name: '沈知行', initials: '沈', company: '云杉供应链', hue: 'aqua' }}
    priority={{ label: '高', hue: 'coral' }}
    minutesLeft={24}
    slaMinutes={60}
    onAccept={() => toast({ title: '已分配给你', status: 'normal' })}
  />
)

export default preview
