import * as React from 'react'
import { cn } from 'cn'
import { LineChart } from '@/components/ui/line-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface RankChangesCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Column heads, oldest first */
  periods: string[]
  /** What is ranked, with one rank per period */
  series: RankSeries[]
  /** Name of the series highlighted at first; the biggest climber by default */
  defaultSeries?: string
  /** Called with the name when another series is picked */
  onSeriesChange?: (name: string) => void
}

export interface RankSeries {
  name: string
  /** Rank per period, 1 is the top */
  ranks: number[]
}

const climb = (s: RankSeries) => s.ranks[0] - s.ranks[s.ranks.length - 1]

const AXIS_HEIGHT = 28

/** Lines cross when places are swapped. Pick a name to follow it. */
export function RankChangesCard({
  title,
  periods,
  series,
  defaultSeries,
  onSeriesChange,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: RankChangesCardProps) {
  const [picked, setPicked] = React.useState(() => defaultSeries ?? [...series].sort((a, b) => climb(b) - climb(a))[0]?.name)
  const [hovered, setHovered] = React.useState<string | null>(null)
  const active = hovered ?? picked
  const places = Math.max(...series.flatMap((s) => s.ranks))
  const current = series.find((s) => s.name === active)
  const change = current ? climb(current) : 0
  // The picked line is drawn last so it lies on top
  const drawn = [...series].sort((a, b) => Number(a.name === active) - Number(b.name === active))

  return (
    <Tile size={size} tone={tone} data-slot="rank-changes-card" className={cn('@container gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-lg font-semibold">{title}</span>
        {current && (
          <span className="shrink-0 text-sm" aria-live="polite">
            {current.name}{' '}
            <span className="text-(--tile-soft)">{change > 0 ? `上升 ${change} 位` : change < 0 ? `下降 ${-change} 位` : '名次不变'}</span>
          </span>
        )}
      </div>

      <div dir="ltr" className="flex gap-2">
        <LineChart
          aria-label={title}
          data={periods.map((period, i) => ({ period, ...Object.fromEntries(series.map((s, n) => [`s${n}`, s.ranks[i]])) }))}
          xKey="period"
          series={drawn.map((s) => ({
            dataKey: `s${series.indexOf(s)}`,
            label: s.name,
            color: s.name === active ? 'var(--tile-accent)' : 'color-mix(in srgb, var(--tile-ink) 20%, var(--tile-bg))',
            strokeWidth: s.name === active ? 4 : 2.5,
          }))}
          showDots
          showGrid={false}
          showYAxis
          yDomain={[0.5, places + 0.5]}
          yAxisProps={{ reversed: true, ticks: Array.from({ length: places }, (_, i) => i + 1), interval: 0 }}
          xAxisProps={{ height: AXIS_HEIGHT, interval: 0 }}
          margin={{ top: 0, bottom: 0, left: 0, right: 10 }}
          className="h-80 min-w-0 flex-1"
        />
        {/* Each name stands level with the end of its line */}
        <div className="flex h-80 w-24 shrink-0 flex-col @sm:w-32" style={{ paddingBottom: AXIS_HEIGHT }}>
          {[...series].sort((a, b) => a.ranks[a.ranks.length - 1] - b.ranks[b.ranks.length - 1]).map((s) => (
            <span key={s.name} className="flex min-h-0 flex-1 items-center">
              <button
                type="button"
                aria-pressed={s.name === picked}
                aria-label={`${s.name}，${periods.map((p, i) => `${p}第 ${s.ranks[i]} 名`).join('，')}`}
                onPointerEnter={() => setHovered(s.name)}
                onPointerLeave={() => setHovered(null)}
                onClick={() => {
                  setPicked(s.name)
                  onSeriesChange?.(s.name)
                }}
                className={cn(
                  'glaze-focus glaze-hit-area h-8 w-full cursor-pointer truncate rounded-item px-2 text-start text-sm [--glaze-hit-size:36px]',
                  s.name === active ? 'bg-(--tile-track)/70 font-medium' : 'text-(--tile-soft)',
                )}
              >
                {s.name}
              </button>
            </span>
          ))}
        </div>
      </div>
    </Tile>
  )
}
