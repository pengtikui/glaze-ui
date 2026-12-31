import { StatusPill } from '@/components/ui/status-pill'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface ServiceStatusMatrixCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Services to list; in bars 1 is up (green), 0 degraded (orange), other values down (red) */
  services: { name: string; region: string; uptime: string; status: Status; bars: number[] }[]
  /** Card background */
  tone?: TileTone
}

export function ServiceStatusMatrixCard({
  title,
  services,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: ServiceStatusMatrixCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('@container gap-4', className)} data-slot="service-status-matrix-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-xl font-semibold">{title}</span>
        <StatusPill status="normal">全部正常</StatusPill>
      </div>
      <div className={cn('grid flex-1 grid-cols-1 gap-3', size !== 'l' && '@sm:grid-cols-2')}>
        {services.map((s) => (
          <div
            key={s.name}
            className="flex flex-col justify-between gap-2 rounded-inner bg-glaze-n25 px-4 py-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-sm font-semibold text-(--tile-ink)">{s.name}</span>
                <span className="ms-2 text-xs text-(--tile-soft)">{s.region}</span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-xs font-medium text-glaze-mint-700">
                  {s.uptime}
                </span>
                <StatusPill status={s.status} size="sm" />
              </div>
            </div>
            <div className="flex h-3 gap-0.75">
              {s.bars.map((b, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-full"
                  style={{
                    backgroundColor:
                      b === 1 ? 'var(--glaze-mint-500)' : b === 0 ? 'var(--glaze-peach-500)' : 'var(--glaze-coral-500)',
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
