import * as React from 'react'
import { cn } from 'cn'
import { ProgressRing, type ProgressHue } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Status } from '@/lib/tokens'

export interface ServerResourceCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Node or host name */
  nodeName: React.ReactNode
  /** Line under the name, e.g. spec or zone; hidden when omitted */
  description?: React.ReactNode
  /** Top-right slot, e.g. a StatusPill; hidden when omitted */
  status?: React.ReactNode
  /** One ring per metric */
  metrics: ServerResourceMetric[]
  /** Usage (% of max) at which a ring switches to the warning / error color; pass `{}` to turn off */
  thresholds?: Partial<Record<'warning' | 'error', number>>
}

export interface ServerResourceMetric {
  /** Stable key; required when `label` is not a string */
  id?: string
  /** Metric name, e.g. "CPU" */
  label: React.ReactNode
  /** Current usage */
  value: number
  /** Upper bound of `value`; 100 means `value` is a percentage */
  max?: number
  /** Second line, e.g. "24.6 / 64 GB" */
  detail?: React.ReactNode
  /** Ring color; overrides `thresholds`. Follows the card's main color when omitted */
  hue?: ProgressHue
}

/** Ring colors for threshold states, matching SEMANTIC_TOKENS.warning / .error. */
const THRESHOLD_HUES: Record<Extract<Status, 'warning' | 'error'>, ProgressHue> = {
  warning: 'peach',
  error: 'coral',
}

const DEFAULT_THRESHOLDS = { warning: 80, error: 90 }

export function ServerResourceCard({
  nodeName,
  description,
  status,
  metrics,
  thresholds = DEFAULT_THRESHOLDS,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ServerResourceCardProps) {
  const labelId = React.useId()
  const theme = TILE_THEMES[tone]

  const ringHue = (metric: ServerResourceMetric): ProgressHue | undefined => {
    if (metric.hue) return metric.hue
    const pct = (metric.value / (metric.max ?? 100)) * 100
    if (thresholds.error !== undefined && pct >= thresholds.error) return THRESHOLD_HUES.error
    if (thresholds.warning !== undefined && pct >= thresholds.warning) return THRESHOLD_HUES.warning
    return undefined
  }

  return (
    <Tile
      size={size}
      tone={tone}
      className={cn('gap-5', className)}
      data-slot="server-resource-card"
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-base font-semibold">{nodeName}</span>
          {description !== undefined && (
            <span className="truncate text-xs" style={{ color: theme.soft }}>
              {description}
            </span>
          )}
        </div>
        {status !== undefined && <div className="shrink-0">{status}</div>}
      </div>

      <div className="my-auto grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.id ?? (typeof metric.label === 'string' ? metric.label : i)}
            data-slot="server-resource-card-metric"
            className="flex min-w-0 items-center gap-3"
          >
            <ProgressRing
              aria-labelledby={`${labelId}-${i}`}
              value={metric.value}
              max={metric.max}
              size={72}
              strokeWidth={7}
              hue={ringHue(metric)}
              showValue
              className="shrink-0"
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span id={`${labelId}-${i}`} className="truncate text-sm font-semibold">{metric.label}</span>
              {metric.detail !== undefined && (
                <span className="truncate text-xs" style={{ color: theme.soft }}>
                  {metric.detail}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
