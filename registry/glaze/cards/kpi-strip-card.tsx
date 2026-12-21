import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface KpiStripCardProps extends CardTileProps {
  metrics: { label: string; value: string; delta: string; status: Status; sub?: string }[]
  tone?: TileTone
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function KpiStripCard({
  metrics,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: KpiStripCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} data-slot="kpi-strip-card" className={className} {...props}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.slice(0, 4).map((m, i) => (
          <div
            key={m.label}
            className={i > 0 ? 'lg:border-l lg:border-glaze-n150 lg:pl-6' : ''}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-(--tile-soft)">{m.label}</span>
              <span
                className="shrink-0 text-sm font-medium whitespace-nowrap tabular-nums"
                style={{
                  color: DELTA_HUES[m.status]
                    ? HUE_PALETTES[DELTA_HUES[m.status]!][theme.dark ? 300 : 700]
                    : theme.soft,
                }}
              >
                {m.delta}
              </span>
            </div>
            <div className="mt-2 font-glaze-display text-3xl leading-none font-bold tracking-tight text-(--tile-ink)">
              {m.value}
            </div>
            {m.sub && <div className="mt-1.5 text-xs text-(--tile-soft)">{m.sub}</div>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
