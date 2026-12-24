import { ShiftRosterCard } from '@/components/cards/shift-roster-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ShiftRosterCard
    title="静安店 · 第 42 周"
    today={3}
    days={[
      { label: '周一', date: '10/12' },
      { label: '周二', date: '10/13' },
      { label: '周三', date: '10/14' },
      { label: '周四', date: '10/15' },
      { label: '周五', date: '10/16' },
      { label: '周六', date: '10/17' },
      { label: '周日', date: '10/18' },
    ]}
    shifts={{
      am: { label: '早班', hours: '8–16', hue: 'lemon' },
      pm: { label: '中班', hours: '12–20', hue: 'sky' },
      night: { label: '晚班', hours: '16–24', hue: 'lilac' },
    }}
    staff={[
      { name: '方晓晴', initials: '方', hue: 'peach', shifts: ['am', 'am', null, 'am', 'am', 'pm', null] },
      { name: '贺之舟', initials: '贺', hue: 'sky', shifts: ['pm', 'pm', 'pm', null, null, 'am', 'am'] },
      { name: '宋以宁', initials: '宋', hue: 'mint', shifts: ['night', null, 'night', 'night', 'night', null, 'pm'] },
      { name: '罗一鸣', initials: '罗', hue: 'lilac', shifts: [null, 'night', 'am', 'pm', 'pm', 'night', 'night'] },
    ]}
  />
)

export default preview
