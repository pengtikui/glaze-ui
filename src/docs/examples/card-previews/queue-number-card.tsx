import * as React from 'react'
import { QueueNumberCard } from '@/components/cards/queue-number-card'
import type { CardPreview } from '@/docs/examples/types'

/** The number moves up every few seconds and starts over after your turn. */
function Queue({ onCancel }: { onCancel: () => void }) {
  const [serving, setServing] = React.useState(41)
  React.useEffect(() => {
    const timer = window.setInterval(() => setServing((n) => (n >= 46 ? 41 : n + 1)), 4000)
    return () => window.clearInterval(timer)
  }, [])
  return <QueueNumberCard place="内科 · 二楼候诊区" prefix="A" number={46} serving={serving} minutesEach={6} counter="3 号诊室" onCancel={onCancel} />
}

const preview: CardPreview = ({ toast }) => <Queue onCancel={() => toast({ title: '已取消排队', status: 'info' })} />

export default preview
