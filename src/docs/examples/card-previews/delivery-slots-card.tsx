import { DeliverySlotsCard } from '@/components/cards/delivery-slots-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <DeliverySlotsCard
    days={[
      {
        label: '今天',
        date: '14',
        slots: [
          { time: '10:00–12:00', fee: 8, full: true },
          { time: '14:00–16:00', fee: 12 },
          { time: '16:00–18:00', fee: 8 },
          { time: '18:00–20:00', fee: 15 },
        ],
      },
      {
        label: '周四',
        date: '15',
        slots: [
          { time: '08:00–10:00', fee: 5 },
          { time: '10:00–12:00', fee: 0 },
          { time: '14:00–16:00', fee: 0 },
          { time: '18:00–20:00', fee: 8, full: true },
        ],
      },
      {
        label: '周五',
        date: '16',
        slots: [
          { time: '08:00–10:00', fee: 0 },
          { time: '10:00–12:00', fee: 0 },
          { time: '16:00–18:00', fee: 0 },
          { time: '18:00–20:00', fee: 8 },
        ],
      },
    ]}
    onConfirm={(day, slot) => toast({ title: `${day.label} ${slot.time} 送达`, status: 'normal' })}
  />
)

export default preview
