import { StatusPill } from '@/components/ui/status-pill'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface ServiceStatusMatrixCardProps extends CardTileProps {
  title: string
  services: { name: string; region: string; uptime: string; status: Status; bars: number[] }[]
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
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="service-status-matrix-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
        <StatusPill status="normal">全部正常</StatusPill>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {services.map((s) => (
          <div
            key={s.name}
            className="flex flex-col gap-2 rounded-inner bg-glaze-n25 px-4 py-3.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[14px] font-bold text-(--tile-ink)">{s.name}</span>
                <span className="ml-2 text-[12px] text-(--tile-soft)">{s.region}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-glaze-mono text-[12px] font-semibold text-glaze-mint-700">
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
