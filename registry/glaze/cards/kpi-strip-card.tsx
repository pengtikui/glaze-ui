import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export function KpiStripCard({
  metrics,
  tone = 'white',
}: {
  metrics: { label: string; value: string; delta: string; status: Status; sub?: string }[]
  tone?: TileTone
}) {
  return (
    <Tile size="f" tone={tone}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.slice(0, 4).map((m, i) => (
          <div
            key={m.label}
            className={i > 0 ? 'lg:border-l lg:border-glaze-n150 lg:pl-6' : ''}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-glaze-n600">{m.label}</span>
              <StatusPill status={m.status} showDot={false} size="sm">{m.delta}</StatusPill>
            </div>
            <div className="mt-2 font-glaze-display text-[36px] leading-none font-extrabold tracking-[-0.03em] text-glaze-n900">
              {m.value}
            </div>
            {m.sub && <div className="mt-1.5 text-[12px] text-glaze-n500">{m.sub}</div>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
