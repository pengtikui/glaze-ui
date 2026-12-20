import { FunnelChart } from '@/components/ui/funnel-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface FunnelCardProps extends CardTileProps {
  title: string
  steps: { label: string; count: string; pct: number }[]
  tone?: TileTone
}

export function FunnelCard({ title, steps, tone = 'periwinkle',
  size = 't',
  className,
  ...props }: FunnelCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="funnel-card" {...props}>
      <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
      <FunnelChart
        tone={tone}
        steps={steps.map((s) => ({
          label: s.label,
          displayValue: s.count,
          pct: s.pct,
        }))}
      />
    </Tile>
  )
}
