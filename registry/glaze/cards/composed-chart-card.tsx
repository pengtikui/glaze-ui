import { cn } from 'cn'
import { ComposedChart, type ComposedSeries } from '@/components/ui/composed-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface ComposedChartHighlight {
  /** Metric name */
  label: string
  /** Metric value */
  value: string
  /** Value accent hue */
  hue?: Hue
}

export interface ComposedChartCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Subtitle (data range or metric definition) */
  subtitle?: string
  /** Single-metric change in the top-right corner (common at L size) */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Multi-metric summary in the top-right corner (common at F size) */
  highlights?: ComposedChartHighlight[]
  /** Chart data */
  data: readonly object[]
  /** X-axis field key */
  xKey: string
  /** Bar/area/line series config */
  series: ComposedSeries[]
  /** Left Y-axis tick formatter */
  leftYTickFormatter?: (value: unknown) => string
  /** Right Y-axis tick formatter */
  rightYTickFormatter?: (value: unknown) => string
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function ComposedChartCard({
  title,
  subtitle,
  delta,
  deltaStatus = 'normal',
  highlights,
  data,
  xKey,
  series,
  leftYTickFormatter,
  rightYTickFormatter,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: ComposedChartCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="composed-chart-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-glaze-display text-xl font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-sm" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        {highlights && highlights.length > 0 ? (
          <div className="flex flex-wrap items-center gap-5">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col">
                <span className="text-xs font-medium" style={{ color: theme.soft }}>
                  {h.label}
                </span>
                <span
                  className="font-glaze-display text-xl leading-6 font-semibold tabular-nums"
                  style={{
                    color: h.hue
                      ? theme.dark
                        ? HUE_PALETTES[h.hue][300]
                        : HUE_PALETTES[h.hue][700]
                      : theme.ink,
                  }}
                >
                  {h.value}
                </span>
              </div>
            ))}
          </div>
        ) : delta ? (
          <span
            className="text-sm font-medium whitespace-nowrap tabular-nums"
            style={{
              color: DELTA_HUES[deltaStatus]
                ? HUE_PALETTES[DELTA_HUES[deltaStatus]][theme.dark ? 300 : 700]
                : theme.soft,
            }}
          >
            {delta}
          </span>
        ) : null}
      </div>

      <div className="min-h-68 flex-1 w-full">
        <ComposedChart
          data={data}
          xKey={xKey}
          series={series}
          leftYTickFormatter={leftYTickFormatter}
          rightYTickFormatter={rightYTickFormatter}
          tone={tone}
          className={size === 'f' ? 'h-[297px]' : 'h-[307px]'}
        />
      </div>
    </Tile>
  )
}
