import type * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface LoanRepaymentCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Loan name */
  title: string
  /** Icon in front of the name */
  icon?: React.ReactNode
  /** Interest rate and repayment method, not shown in `s` */
  terms?: string
  /** Amount still owed */
  remaining: number
  /** Installments paid */
  paidPeriods: number
  /** Number of installments */
  totalPeriods: number
  /** Next installment */
  next: { date: string; amount: number }
  /** Symbol placed before the amounts */
  currency?: string
  /** Called when the early repayment button is clicked */
  onRepay?: () => void
}

export function LoanRepaymentCard({
  title,
  icon,
  terms,
  remaining,
  paidPeriods,
  totalPeriods,
  next,
  currency = '¥',
  onRepay,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: LoanRepaymentCardProps) {
  const theme = TILE_THEMES[tone]
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`

  const small = size === 's'

  return (
    <Tile size={size} tone={tone} data-slot="loan-repayment-card" className={cn(small ? 'gap-3' : 'gap-4', className)} {...props}>
      <div className={cn('flex justify-between', small ? 'flex-col gap-1.5' : 'items-center gap-3')}>
        <div className="flex min-w-0 items-center gap-3">
          {icon}
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{title}</span>
            {terms && !small && <span className="truncate text-sm text-(--tile-soft)">{terms}</span>}
          </div>
        </div>
        <div className={cn('flex shrink-0', small ? 'items-baseline justify-between gap-2' : 'flex-col items-end')}>
          <span className="text-2xl font-semibold tracking-tight">{money(remaining)}</span>
          <span className="text-xs text-(--tile-soft)">剩余本金</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Progress value={paidPeriods} max={totalPeriods} size="md" aria-label={title} />
        {!small && (
          <span className="text-xs text-(--tile-soft)">
            已还 {paidPeriods} / {totalPeriods} 期
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        {small ? (
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-xs text-(--tile-soft)">{next.date} 应还</span>
            <span className="text-sm font-semibold">{money(next.amount)}</span>
          </span>
        ) : (
          <span className="truncate text-sm">
            {next.date} 应还 <span className="font-semibold">{money(next.amount)}</span>
          </span>
        )}
        <Button size="sm" variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={onRepay}>
          提前还款
        </Button>
      </div>
    </Tile>
  )
}
