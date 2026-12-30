import { AccountHealthCard } from '@/components/cards/account-health-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AccountHealthCard
    company="海岚餐饮集团"
    delta={-6}
    factors={[
      { label: '使用', score: 86, note: '每周 42 人登录' },
      { label: '工单', score: 72, note: '2 个未解决' },
      { label: '付款', score: 95, note: '连续 9 期按时' },
      { label: '联系', score: 35, note: '47 天没有沟通' },
    ]}
    renewal={{ date: '12 月 8 日', amount: '¥126,000' }}
  />
)

export default preview
