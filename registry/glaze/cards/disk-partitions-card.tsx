import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface DiskPartitionsCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Volumes with used and total space in GB and their mount point */
  volumes: { name: string; usedGb: number; totalGb: number; mount: string }[]
  /** Card background */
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
      <span className="font-glaze-display text-base font-semibold">{title}</span>
      <div className="flex flex-col gap-3.5">
        {volumes.map((v) => (
          <div key={v.name} className="flex flex-col gap-1">
            <Meter value={v.usedGb} max={v.totalGb}>
              <MeterLabel>{v.name}</MeterLabel>
              <MeterValue>{`${v.usedGb}/${v.totalGb} GB`}</MeterValue>
            </Meter>
            <span className="font-glaze-mono text-xs text-(--tile-soft)">{v.mount}</span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
