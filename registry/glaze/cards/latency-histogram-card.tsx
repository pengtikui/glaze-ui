import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface LatencyHistogramCardProps extends CardTileProps<'w' | 't' | 'l' | 'f'> {
  /** What is measured */
  title: string
  /** Number of requests per bucket; all buckets are equally wide */
  counts: number[]
  /** Width of one bucket */
  bucketSize: number
  /** Unit of the values */
  unit?: string
  /** Percentiles marked on the chart, from low to high */
  percentiles: { label: string; value: number }[]
}

/** Bars past the last percentile are the slow tail. */
export function LatencyHistogramCard({
  title,
  counts,
  bucketSize,
  unit = 'ms',
  percentiles,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: LatencyHistogramCardProps) {
  const total = counts.reduce((sum, c) => sum + c, 0)
  const end = counts.length * bucketSize
  const tail = percentiles.at(-1)?.value ?? end

  return (
    <Tile size={size} tone={tone} data-slot="latency-histogram-card" className={cn('gap-4', className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold">{title}</span>
          <span className="text-sm text-(--tile-soft) tabular-nums">
            {total.toLocaleString('en-US')} 次请求
          </span>
        </div>
        <dl className="m-0 flex gap-5">
          {percentiles.map((p) => (
            <div key={p.label} className="flex flex-col items-end">
              <dt className="text-xs text-(--tile-soft)">{p.label}</dt>
              <dd className="m-0 text-lg leading-6 font-semibold tabular-nums">
                {p.value}
                <span className="ms-0.5 text-xs font-normal text-(--tile-soft)">{unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative min-h-34 w-full flex-1">
        <BarChart
          aria-label={title}
          data={counts.map((count, i) => ({
            middle: (i + 0.5) * bucketSize,
            count,
            fill: i * bucketSize >= tail ? 'var(--glaze-coral-500)' : 'var(--tile-accent)',
          }))}
          xKey="middle"
          series={[{ dataKey: 'count', label: '请求', color: 'var(--tile-accent)' }]}
          barCategoryGap={1}
          minPointSize={3}
          valueDomain={[0, Math.max(...counts) * 1.25]}
          showGrid={false}
          xAxisProps={{ type: 'number', domain: [0, end], ticks: [0, 0.25, 0.5, 0.75, 1].map((step) => Math.round(end * step)) }}
          labelFormatter={(middle) => `${Number(middle) - bucketSize / 2}–${Number(middle) + bucketSize / 2} ${unit}`}
          annotations={percentiles.map((p) => ({ x: p.value, label: p.label }))}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
