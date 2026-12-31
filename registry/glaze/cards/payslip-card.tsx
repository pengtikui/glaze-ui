import * as React from 'react'
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface PayslipCardProps extends CardTileProps<'t' | 'l'> {
  /** Pay period, such as a month */
  period: string
  /** Amounts paid, before deductions */
  earnings: PayslipLine[]
  /** Amounts taken off, as positive numbers */
  deductions: PayslipLine[]
  /** When and where the money arrives */
  paidTo?: string
  /** Symbol placed before the amounts */
  currency?: string
  /** Hides the amounts at first */
  defaultConcealed?: boolean
}

export interface PayslipLine {
  label: string
  amount: number
}

export function PayslipCard({
  period,
  earnings,
  deductions,
  paidTo,
  currency = '¥',
  defaultConcealed = false,
  size = 't',
  tone = 'sky',
  className,
  ...props
}: PayslipCardProps) {
  const theme = TILE_THEMES[tone]
  const [concealed, setConcealed] = React.useState(defaultConcealed)
  const add = (lines: PayslipLine[]) => lines.reduce((sum, line) => sum + line.amount, 0)
  const gross = add(earnings)
  const net = gross - add(deductions)
  const money = (value: number) => (concealed ? '••••' : `${currency}${value.toLocaleString('en-US')}`)

  return (
    <Tile size={size} tone={tone} data-slot="payslip-card" className={cn('gap-5', className)} {...props}>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-semibold">{period}</span>
          <Button
            size="icon"
            variant="ghost"
            className="-my-1 -me-2 size-8 text-(--tile-ink)"
            aria-label={concealed ? '显示金额' : '隐藏金额'}
            aria-pressed={concealed}
            onClick={() => setConcealed(!concealed)}
          >
            {concealed ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
          </Button>
        </div>
        <span className="text-4xl font-bold tracking-tight tabular-nums">{money(net)}</span>
        {paidTo && <span className="text-sm text-(--tile-soft)">{paidTo}</span>}
      </div>

      <div className="flex flex-col gap-4 text-sm">
        {[
          { label: '应发', lines: earnings, sign: '' },
          { label: '扣除', lines: deductions, sign: '−' },
        ].map((group) => (
          <div key={group.label} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3">
              <span className="font-semibold">{group.label}</span>
              <Progress
                size="sm"
                value={(add(group.lines) / gross) * 100}
                aria-label={group.label}
                className={cn('w-auto flex-1', group.sign && '**:data-[slot=progress-indicator]:bg-(--tile-soft)')}
              />
              <span className="font-semibold tabular-nums">{money(add(group.lines))}</span>
            </div>
            <dl className="m-0 flex flex-col gap-1">
              {group.lines.map((line) => (
                <div key={line.label} className="flex justify-between gap-3">
                  <dt className="truncate text-(--tile-soft)">{line.label}</dt>
                  <dd className="m-0 tabular-nums">
                    {!concealed && group.sign}
                    {money(line.amount)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Tile>
  )
}
