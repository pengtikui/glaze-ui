import * as React from 'react'
import { cn } from 'cn'
import { Cube } from '@phosphor-icons/react'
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

export interface ObjectDetailCardProps extends CardTileProps {
  name: string
  subtitle: string
  status: Status
  statusLabel?: string
  icon?: React.ReactNode
  iconHue?: Hue
  fields: { label: string; value: string }[]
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
      <div className="flex items-center gap-3">
        <ItemIcon hue={iconHue} size="md" className="w-10 h-10 rounded-item">
          {icon ?? <Cube size={20} />}
        </ItemIcon>
        <span className="flex-1 min-w-0 flex flex-col gap-0.5">
          <span className="text-[17px] font-bold truncate">{name}</span>
          <span className="text-[12px] truncate" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        </span>
        <StatusPill status={status}>{statusLabel}</StatusPill>
      </div>
      <KeyValueList layout="grid">
        {fields.map((f, i) => (
          <KeyValueItem key={i}>
            <KeyValueLabel>{f.label}</KeyValueLabel>
            <KeyValueValue>{f.value}</KeyValueValue>
          </KeyValueItem>
        ))}
      </KeyValueList>
    </Tile>
  )
}
