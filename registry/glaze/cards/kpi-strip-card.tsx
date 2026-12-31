import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface KpiStripCardProps extends CardTileProps<'t' | 'l' | 'f'> {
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
  const large = size === 'l'

  return (
    <Tile size={size} tone={tone} data-slot="kpi-strip-card" className={cn('@container', className)} {...props}>
      <div className={cn('grid flex-1 grid-cols-1 content-between gap-x-6 gap-y-5 @sm:grid-cols-2 @3xl:grid-cols-4', large && '@sm:-m-6 @sm:auto-rows-fr @sm:content-stretch @sm:gap-0')}>
        {metrics.slice(0, 4).map((m, i) => (
          <div
            key={m.label}
            className={cn(
              i > 0 && '@3xl:border-s @3xl:border-glaze-n150 @3xl:ps-6',
              // Two by two, divided by a cross
              large && 'flex flex-col justify-center @sm:px-6',
              large && i % 2 === 1 && '@sm:border-s @sm:border-glaze-n150',
              large && i > 1 && '@sm:border-t @sm:border-glaze-n150',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-(--tile-soft)">{m.label}</span>
              <StatusPill status={m.status} showDot={false} size="sm">{m.delta}</StatusPill>
            </div>
            <div className={cn('mt-2 font-glaze-display text-3xl leading-none font-bold tracking-tight text-(--tile-ink)', large && '@sm:text-4xl @sm:leading-none')}>
              <bdi>{m.value}</bdi>
            </div>
            {m.sub && <div className="mt-1.5 text-xs text-(--tile-soft)"><bdi>{m.sub}</bdi></div>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
