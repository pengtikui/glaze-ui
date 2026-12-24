import { HouseIcon } from '@phosphor-icons/react'
import { LoanRepaymentCard } from '@/components/cards/loan-repayment-card'
import { ItemIcon } from '@/components/ui/item-icon'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LoanRepaymentCard
    title="公寓贷款"
    icon={
      <ItemIcon>
        <HouseIcon weight="fill" />
      </ItemIcon>
    }
    terms="等额本息 · 年利率 3.25%"
    remaining={1284600}
    paidPeriods={62}
    totalPeriods={360}
    next={{ date: '11 月 20 日', amount: 6480 }}
  />
)

export default preview
