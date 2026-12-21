import { StatusPill } from '@/components/ui/status-pill'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface KpiStripCardProps extends CardTileProps {
  metrics: { label: string; value: string; delta: string; status: Status; sub?: string }[]
  tone?: TileTone
}

export function KpiStripCard({
  metrics,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: KpiStripCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="kpi-strip-card" className={className} {...props}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.slice(0, 4).map((m, i) => (
          <div
            key={m.label}
            className={i > 0 ? 'lg:border-l lg:border-glaze-n150 lg:pl-6' : ''}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-(--tile-soft)">{m.label}</span>
              <StatusPill status={m.status} showDot={false} size="sm">{m.delta}</StatusPill>
            </div>
            <div className="mt-2 font-glaze-display text-[32px] leading-none font-bold tracking-[-0.03em] text-(--tile-ink)">
              {m.value}
            </div>
            {m.sub && <div className="mt-1.5 text-[12px] text-(--tile-soft)">{m.sub}</div>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
