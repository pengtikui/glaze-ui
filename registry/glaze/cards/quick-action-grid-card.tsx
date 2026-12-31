import * as React from 'react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface QuickActionGridCardProps extends CardTileProps<'s' | 'w' | 't'> {
  /** Heading of the card */
  label: string
  /** Buttons of the 2 by 2 grid; only the first four are shown */
  actions: { id: string; label: string; icon: React.ReactNode; hue: Hue; onClick?: () => void }[]
  /** Card background */
  tone?: TileTone
}

export function QuickActionGridCard({
  label,
  actions,
  tone = 'white',
  size = 's',
  className,
  ...props
}: QuickActionGridCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('p-5 justify-between gap-2', className)} data-slot="quick-action-grid-card" {...props}>
      <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-1.5">
        {actions.slice(0, 4).map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={a.onClick}
            className={`flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-control px-2 py-1.5 text-xs font-medium outline-none hover:brightness-95 ${PRESS_CLASS}`}
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 12)
                : HUE_PALETTES[a.hue][50],
              color: theme.dark ? theme.ink : HUE_PALETTES[a.hue][700],
            }}
          >
            <ItemIcon hue={a.hue} size="sm" className="size-6 rounded-icon text-sm [&>svg]:size-3.5">
              {a.icon}
            </ItemIcon>
            <span className="w-full truncate text-center">{a.label}</span>
          </button>
        ))}
      </div>
    </Tile>
  )
}
