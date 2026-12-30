import { FindTimeCard } from '@/components/cards/find-time-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <FindTimeCard
    title="新店开业筹备会"
    days={[
      { label: '周一', date: '19' },
      { label: '周二', date: '20' },
      { label: '周三', date: '21' },
      { label: '周四', date: '22' },
      { label: '周五', date: '23' },
    ]}
    people={[
      { name: '方晓晴', initials: '方', hue: 'peach', busy: [[[9, 12], [14, 16]], [[9, 11], [16, 18]], [[13, 15]], [[9, 10]], [[9, 13]]] },
      { name: '贺之舟', initials: '贺', hue: 'sky', busy: [[[10, 11], [15, 18]], [[9, 12]], [[9, 11], [15, 17]], [[14, 18]], [[11, 12], [15, 16]]] },
      { name: '宋以宁', initials: '宋', hue: 'mint', busy: [[[13, 17]], [[14, 15], [17, 18]], [[9, 12]], [[9, 12], [15, 16]], [[9, 11]]] },
      { name: '罗一鸣', initials: '罗', hue: 'lilac', busy: [[[9, 13]], [[10, 13], [15, 17]], [[11, 14]], [[10, 11], [16, 18]], [[13, 18]]] },
    ]}
    onBook={({ free }) => toast({ title: `已邀请 ${free.length} 人`, status: 'normal' })}
  />
)

export default preview
