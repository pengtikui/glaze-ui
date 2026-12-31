import type * as React from 'react'
import { cn } from 'cn'
import { Barcode } from '@/components/ui/barcode'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface MemberCodeCardProps extends CardTileProps<'s' | 'w'> {
  /** Store or brand name */
  brand: string
  /** Icon in front of the brand */
  icon?: React.ReactNode
  /** Membership level */
  level?: string
  /** Label of the balance on the right */
  balanceLabel?: string
  /** Points or balance */
  balance: string
  /** Member number in the barcode */
  memberNo: string
}

export function MemberCodeCard({
  brand,
  icon,
  level,
  balanceLabel = '积分',
  balance,
  memberNo,
  size = 'w',
  tone = 'ink',
  className,
  ...props
}: MemberCodeCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="member-code-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon}
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-lg font-semibold">{brand}</span>
            {level && <span className="truncate text-sm text-(--tile-soft)">{level}</span>}
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="text-lg font-semibold">{balance}</span>
          <span className="text-sm text-(--tile-soft)">{balanceLabel}</span>
        </div>
      </div>

      <Barcode value={memberNo} className="w-full" />
    </Tile>
  )
}
