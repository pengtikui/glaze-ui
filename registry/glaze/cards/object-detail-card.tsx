import * as React from 'react'
import { cn } from 'cn'
import { CubeIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface ObjectDetailCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Name of the object */
  name: string
  /** Line under the name */
  subtitle: string
  /** Status color of the pill */
  status: Status
  /** Text of the status pill; the default label of the status without it */
  statusLabel?: string
  /** Icon before the name; a cube without it */
  icon?: React.ReactNode
  /** Color of the icon background */
  iconHue?: Hue
  /** Label and value pairs laid out in a grid, the first two in `s` */
  fields: { label: string; value: string }[]
  /** Card background */
  tone?: TileTone
}

export function ObjectDetailCard({
  name,
  subtitle,
  status,
  statusLabel,
  icon,
  iconHue = 'aqua',
  fields,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ObjectDetailCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="object-detail-card" className={className} {...props}>
      <div className={cn('flex items-center gap-3', size === 's' && 'flex-wrap justify-between gap-y-2')}>
        <ItemIcon hue={iconHue} size="md" className="w-10 h-10 rounded-item">
          {icon ?? <CubeIcon />}
        </ItemIcon>
        <span className={cn('flex min-w-0 flex-col gap-0.5', size === 's' ? 'order-last basis-full' : 'flex-1')}>
          <span className="text-base font-semibold truncate">{name}</span>
          <span className="text-xs truncate" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        </span>
        <StatusPill status={status}>{statusLabel}</StatusPill>
      </div>
      <KeyValueList layout="grid" className={size === 's' ? 'grid-cols-2' : undefined}>
        {(size === 's' ? fields.slice(0, 2) : fields).map((f, i) => (
          <KeyValueItem key={i} className={size === 's' ? 'flex-col items-start gap-0' : undefined}>
            <KeyValueLabel>{f.label}</KeyValueLabel>
            <KeyValueValue>{f.value}</KeyValueValue>
          </KeyValueItem>
        ))}
      </KeyValueList>
    </Tile>
  )
}
