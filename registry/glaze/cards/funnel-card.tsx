import { FunnelChart } from '@/components/ui/funnel-chart'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface FunnelCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Stages from top to bottom, count is the shown text and pct the size from 0 to 100 */
  steps: { label: string; count: string; pct: number }[]
  /** Card background */
  tone?: TileTone
}

export function FunnelCard({ title, steps, tone = 'periwinkle',
  size = 't',
  className,
  ...props }: FunnelCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="funnel-card" {...props}>
      <span className="font-glaze-display text-base font-semibold">{title}</span>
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
