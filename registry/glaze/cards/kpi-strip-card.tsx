import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface KpiStripCardProps extends CardTileProps {
  /** Metrics shown side by side; only the first 4 are shown */
  metrics: { label: string; value: string; delta: string; status: Status; sub?: string }[]
  /** Card background */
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
            className={i > 0 ? 'lg:border-s lg:border-glaze-n150 lg:ps-6' : ''}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-(--tile-soft)">{m.label}</span>
              <StatusPill status={m.status} showDot={false} size="sm">{m.delta}</StatusPill>
            </div>
            <div className="mt-2 font-glaze-display text-3xl leading-none font-bold tracking-tight text-(--tile-ink)">
              <bdi>{m.value}</bdi>
            </div>
            {m.sub && <div className="mt-1.5 text-xs text-(--tile-soft)"><bdi>{m.sub}</bdi></div>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
