import { cn } from 'cn'
import { LineChart } from '@/components/ui/line-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface ControlChartCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** What is measured */
  title: string
  /** Unit of the measurements */
  unit?: string
  /** Measurements in order */
  samples: ControlChartSample[]
  /** Value the process aims for */
  target: number
  /** Lower and upper control limit */
  limits: [lower: number, upper: number]
  /** Decimal places of the values */
  digits?: number
}

export interface ControlChartSample {
  /** Time or batch of the sample */
  label: string
  value: number
}

/** Points inside the band are normal variation; the ones outside need a look. */
export function ControlChartCard({
  title,
  unit,
  samples,
  target,
  limits,
  digits = 2,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: ControlChartCardProps) {
  const [lower, upper] = limits
  const outside = (value: number) => value < lower || value > upper
  const values = samples.map((s) => s.value)
  const pad = (upper - lower) * 0.2
  const count = values.filter(outside).length
  const shown = samples.findLast((s) => outside(s.value)) ?? samples[samples.length - 1]
  const label = (index: unknown) => samples[Number(index)]?.label ?? ''

  return (
    <Tile size={size} tone={tone} data-slot="control-chart-card" className={cn('gap-3', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold">{title}</span>
          <span className={cn('text-sm', count > 0 ? 'text-glaze-coral-700' : 'text-(--tile-soft)')}>{count > 0 ? `${count} 个点超限` : '全部在范围内'}</span>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">
            {shown.value.toFixed(digits)}
            {unit && <span className="ms-1 text-sm font-normal text-(--tile-soft)">{unit}</span>}
          </span>
          <span className="text-xs text-(--tile-soft) tabular-nums">{shown.label}</span>
        </div>
      </div>

      {/* Samples are placed by index, so two with the same label stay apart */}
      <div className="relative min-h-34 w-full flex-1">
        <LineChart
          aria-label={title}
          data={samples.map((s, index) => ({ index, value: s.value }))}
          xKey="index"
          series={[{ dataKey: 'value', label: title, unit, color: 'var(--tile-ink)' }]}
          curve="linear"
          showDots
          showGrid={false}
          showYAxis
          yDomain={[Math.min(lower, ...values) - pad, Math.max(upper, ...values) + pad]}
          yAxisProps={{ orientation: 'right', ticks: [lower, target, upper], interval: 0 }}
          yTickFormatter={(value) => Number(value).toFixed(digits)}
          xAxisProps={{ interval: 'equidistantPreserveStart' }}
          xTickFormatter={label}
          labelFormatter={(index) => label(index)}
          valueFormatter={(value) => `${Number(value).toFixed(digits)}${unit ? ` ${unit}` : ''}`}
          bands={[{ y1: lower, y2: upper, hue: 'accent' }]}
          annotations={[{ y: lower }, { y: upper }]}
          referenceLine={{ y: target, color: 'var(--tile-accent)' }}
          markers={samples.flatMap((s, x) => (outside(s.value) ? [{ x, y: s.value, hue: 'coral' as const }] : []))}
          margin={{ right: 0, left: 0 }}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
