import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface DiskPartitionsCardProps extends CardTileProps {
  title: string
  volumes: { name: string; usedGb: number; totalGb: number; mount: string }[]
  tone?: TileTone
}

export function DiskPartitionsCard({
  title,
  volumes,
  tone = 'white',
  size = 't',
  className,
  ...props
}: DiskPartitionsCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="disk-partitions-card" {...props}>
      <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
      <div className="flex flex-col gap-3.5">
        {volumes.map((v) => (
          <div key={v.name} className="flex flex-col gap-1">
            <Meter value={v.usedGb} max={v.totalGb}>
              <MeterLabel>{v.name}</MeterLabel>
              <MeterValue>{`${v.usedGb}/${v.totalGb} GB`}</MeterValue>
            </Meter>
            <span className="font-glaze-mono text-[12px] text-(--tile-soft)">{v.mount}</span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
