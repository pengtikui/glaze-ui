import { PayslipCard } from '@/components/cards/payslip-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PayslipCard
    period="10 月工资"
    paidTo="10 月 31 日到账 · 尾号 6208"
    earnings={[
      { label: '基本工资', amount: 15000 },
      { label: '绩效奖金', amount: 3200 },
      { label: '餐补', amount: 600 },
    ]}
    deductions={[
      { label: '社保', amount: 1575 },
      { label: '公积金', amount: 1800 },
      { label: '个人所得税', amount: 733 },
    ]}
  />
)

export default preview
