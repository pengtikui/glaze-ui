import { FunnelChart } from '@/components/ui/funnel-chart'
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface FunnelCardProps {
  title: string
  steps: { label: string; count: string; pct: number }[]
  tone?: TileTone
}

export function FunnelCard({ title, steps, tone = 'periwinkle' }: FunnelCardProps) {
  return (
    <Tile size="t" tone={tone} className="justify-start gap-4">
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
