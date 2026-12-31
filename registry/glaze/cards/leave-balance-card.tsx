import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface LeaveBalanceCardProps extends CardTileProps<'s' | 'w'> {
  /** Heading of the card */
  title?: string
  /** Kinds of leave */
  items: LeaveBalanceItem[]
  /** Unit after each number */
  unit?: string
}

export interface LeaveBalanceItem {
  label: string
  /** Days still available */
  left: number
  /** Days granted for the year */
  total: number
  hue?: Hue
}

export function LeaveBalanceCard({
  title = '假期余额',
  items,
  unit = '天',
  size = 's',
  tone = 'white',
  className,
  ...props
}: LeaveBalanceCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="leave-balance-card" className={cn('gap-3', className)} {...props}>
      <span className="truncate text-sm font-medium text-(--tile-soft)">{title}</span>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {items.map((item) => (
          <li key={item.label} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="truncate">{item.label}</span>
              <span className="shrink-0">
                <span className="font-semibold">{item.left}</span>
                <span className="text-xs text-(--tile-soft)">
                  {' '}
                  / {item.total} {unit}
                </span>
              </span>
            </div>
            <Progress value={item.left} max={item.total} hue={item.hue} size="sm" aria-label={item.label} />
          </li>
        ))}
      </ul>
    </Tile>
  )
}
