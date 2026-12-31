import * as React from 'react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface ItemListRow {
  id?: string
  mark: React.ReactNode
  hue: Hue
  name: string
  /** Second piece of text after the name, not shown in `t` */
  subtitle: string
  value: string
  status: Status
  statusLabel?: string
  onClick?: () => void
}

export interface ItemListCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Short total or note to the right of the heading */
  summary: string
  /** Clickable rows of the list, in display order */
  rows: ItemListRow[]
  /** Card background */
  tone?: TileTone
}

export function ItemListCard({
  title,
  summary,
  rows,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: ItemListCardProps) {
  const theme = TILE_THEMES[tone]
  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-2 py-6', tall ? 'px-6' : 'px-7', className)} data-slot="item-list-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-sm" style={{ color: theme.soft }}>
          {summary}
        </span>
      </div>
      <div className={cn('flex flex-col', tall && 'flex-1 *:flex-1')}>
        {rows.map((row, i) => (
          <button
            key={row.id ?? i}
            type="button"
            onClick={row.onClick}
            className="flex items-center gap-3 min-h-11.75 w-full border-0 bg-transparent px-1 -mx-1 rounded-item text-start transition-colors hover:bg-glaze-n25 cursor-pointer glaze-focus"
            style={{ borderTop: i === 0 ? 'none' : '1px solid var(--glaze-n50)' }}
          >
            <ItemIcon hue={row.hue} size="sm" className="w-7.5 h-7.5 rounded-icon text-sm">
              {row.mark}
            </ItemIcon>
            {tall ? (
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-sm font-semibold text-glaze-n900 truncate">{row.name}</span>
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm text-glaze-n700 whitespace-nowrap">{row.value}</span>
                  <StatusPill status={row.status} size="sm">
                    {row.statusLabel}
                  </StatusPill>
                </span>
              </span>
            ) : (
              <>
                <span className="flex-1 min-w-0 flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-glaze-n900 truncate">
                    {row.name}
                  </span>
                  <span className="text-xs text-glaze-n600 truncate">
                    {row.subtitle}
                  </span>
                </span>
                <span className="text-sm text-glaze-n700 shrink-0 whitespace-nowrap">{row.value}</span>
                <StatusPill status={row.status} size="sm">
                  {row.statusLabel}
                </StatusPill>
              </>
            )}
          </button>
        ))}
      </div>
    </Tile>
  )
}
