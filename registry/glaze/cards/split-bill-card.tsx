import * as React from 'react'
import { CheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface SplitBillCardProps extends CardTileProps<'t' | 'l'> {
  /** What was paid for */
  title: string
  /** Date or place */
  subtitle?: string
  /** People sharing the bill, with their amounts and whether they paid */
  people: SplitBillPerson[]
  /** Currency symbol shown before amounts */
  currency?: string
  /** Called when someone is reminded to pay */
  onRemind?: (person: SplitBillPerson) => void
}

export interface SplitBillPerson {
  name: string
  initials: string
  amount: number
  paid?: boolean
  hue?: Hue
}

export function SplitBillCard({
  title,
  subtitle,
  people,
  currency = '¥',
  onRemind,
  size = 't',
  tone = 'white',
  className,
  ...props
}: SplitBillCardProps) {
  const theme = TILE_THEMES[tone]
  const [reminded, setReminded] = React.useState<string[]>([])
  const total = people.reduce((sum, p) => sum + p.amount, 0)
  const received = people.reduce((sum, p) => (p.paid ? sum + p.amount : sum), 0)
  const money = (value: number) => `${currency}${value.toLocaleString('en-US')}`

  return (
    <Tile size={size} tone={tone} data-slot="split-bill-card" className={cn('justify-start gap-5', className)} {...props}>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{title}</span>
            {subtitle && <span className="truncate text-sm text-(--tile-soft)">{subtitle}</span>}
          </div>
          <span className="shrink-0 text-2xl font-semibold tracking-tight">{money(total)}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="h-2 overflow-hidden rounded-full bg-(--tile-track)">
            <span
              className="block h-full rounded-full bg-(--tile-accent)"
              style={{ width: `${total ? (received / total) * 100 : 0}%` }}
            />
          </span>
          <span className="text-xs text-(--tile-soft)">
            已收 {money(received)}，还差 {money(total - received)}
          </span>
        </div>
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col justify-between gap-3 p-0">
        {people.map((p) => (
          <li key={p.name} className="flex h-8 items-center gap-3">
            <Avatar hue={p.hue} size="sm">
              <AvatarFallback>{p.initials}</AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
            <span className="text-sm">{money(p.amount)}</span>
            {p.paid ? (
              <span className="flex w-16 items-center justify-end gap-1 text-xs text-(--tile-soft)">
                <CheckIcon size={14} weight="bold" aria-hidden />
                已付
              </span>
            ) : (
              <Button
                size="sm"
                className="w-16"
                variant={theme.dark ? 'dark-surface' : 'secondary'}
                disabled={reminded.includes(p.name)}
                onClick={() => {
                  setReminded((prev) => [...prev, p.name])
                  onRemind?.(p)
                }}
              >
                {reminded.includes(p.name) ? '已提醒' : '提醒'}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Tile>
  )
}
