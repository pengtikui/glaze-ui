import { cn } from 'cn'
import { SegmentedProgress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface NpsScoreCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Net Promoter Score (-100 to 100) */
  score: number
  /** Change vs. last period (e.g. `+6`) */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Valid responses */
  responses: number
  /** Promoter percentage (0–100) */
  promoters: number
  /** Passive percentage (0–100) */
  passives: number
  /** Detractor percentage (0–100) */
  detractors: number
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function NpsScoreCard({
  title,
  score,
  delta,
  deltaStatus = 'normal',
  responses,
  promoters,
  passives,
  detractors,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: NpsScoreCardProps) {
  const theme = TILE_THEMES[tone]

  const breakdown = [
    {
      label: '推荐者',
      range: '9–10 分',
      value: promoters,
      color: HUE_PALETTES.mint[500],
    },
    {
      label: '中立者',
      range: '7–8 分',
      value: passives,
      color: HUE_PALETTES.peach[500],
    },
    {
      label: '贬损者',
      range: '0–6 分',
      value: detractors,
      color: HUE_PALETTES.coral[500],
    },
  ]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="nps-score-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium" style={{ color: theme.soft }}>
            {title}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums">
              {score}
            </span>
            <span className="font-glaze-mono text-xs font-medium" style={{ color: theme.soft }}>
              NPS
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {delta && (
            <span
              className="text-xs font-medium whitespace-nowrap tabular-nums"
              style={{
                color: DELTA_HUES[deltaStatus]
                  ? HUE_PALETTES[DELTA_HUES[deltaStatus]][theme.dark ? 300 : 700]
                  : theme.soft,
              }}
            >
              {delta}
            </span>
          )}
          <span
            className="text-xs whitespace-nowrap tabular-nums"
            style={{ color: theme.soft }}
          >
            {responses.toLocaleString('zh-CN')} 份反馈
          </span>
        </div>
      </div>

      <SegmentedProgress
        size="lg"
        className="gap-1"
        segments={breakdown.map((item) => ({
          label: item.label,
          value: item.value,
          color: item.color,
        }))}
      />

      <div className="grid grid-cols-3 gap-3">
        {breakdown.map((item) => (
          <div key={item.label} className="flex min-w-0 flex-col gap-0.5">
            <span className="flex items-center gap-1.5 text-xs" style={{ color: theme.soft }}>
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="truncate">{item.label}</span>
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-glaze-display text-lg font-semibold tabular-nums">
                {item.value}%
              </span>
              <span className="truncate font-glaze-mono text-2xs" style={{ color: theme.soft }}>
                {item.range}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
