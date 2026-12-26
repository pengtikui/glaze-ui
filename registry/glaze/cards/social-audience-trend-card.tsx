import * as React from 'react'
import { cn } from 'cn'
import { AreaChart } from '@/components/ui/area-chart'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialAudienceTrendSeries {
  id: string
  platform: SocialPlatformId
  label?: string
  totalFollowers: string
  delta: string
  engagementRate: string
  dailyAvg: string
  hue?: Hue
  data: { date: string; followers: number }[]
}

export interface SocialAudienceTrendCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Multi-platform follower growth data (switch between platforms with the segmented control) */
  channels: SocialAudienceTrendSeries[]
  /** Card tone */
  tone?: TileTone
}

export function SocialAudienceTrendCard({
  title = '涨粉趋势',
  channels,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: SocialAudienceTrendCardProps) {
  const [activeId, setActiveId] = React.useState(channels[0]?.id ?? '')
  const theme = TILE_THEMES[tone]

  const current = React.useMemo(
    () => channels.find((c) => c.id === activeId) ?? channels[0],
    [channels, activeId],
  )

  if (!current) return null

  const preset = getSocialPlatform(current.platform)
  const hue: Hue = current.hue ?? preset.hue
  const strokeColor = theme.dark ? theme.ink : HUE_PALETTES[hue][500]

  const metricBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-audience-trend-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform={current.platform} size="sm" />
          <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
        </div>

        {channels.length > 1 && (
          <SegmentedControl
            size="sm"
            value={current.id}
            onValueChange={setActiveId}
            className={theme.dark ? 'bg-glaze-n0/12' : 'bg-glaze-n50'}
            options={channels.slice(0, 4).map((c) => ({
              value: c.id,
              label: c.label ?? getSocialPlatform(c.platform).label,
            }))}
          />
        )}
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <span className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums">
            {current.totalFollowers}
          </span>
          <span
            className="rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium"
            style={{
              backgroundColor: theme.dark ? alpha(theme.ink, 16) : SEMANTIC_TOKENS.normal.pillBg,
              color: theme.dark ? theme.ink : SEMANTIC_TOKENS.normal.ink,
            }}
          >
            <bdi dir="ltr">{current.delta}</bdi>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1 font-glaze-mono text-xs font-medium"
            style={{ backgroundColor: metricBg, color: theme.soft }}
          >
            互动率 <strong style={{ color: theme.ink }}>{current.engagementRate}</strong>
          </span>
          <span
            className="rounded-full px-3 py-1 font-glaze-mono text-xs font-medium"
            style={{ backgroundColor: metricBg, color: theme.soft }}
          >
            日均 <strong style={{ color: theme.ink }}><bdi dir="ltr">{current.dailyAvg}</bdi></strong>
          </span>
        </div>
      </div>

      <div className="min-h-48 flex-1 w-full">
        <AreaChart
          data={current.data}
          xKey="date"
          series={[
            {
              dataKey: 'followers',
              label: `${current.label ?? preset.label} 粉丝`,
              color: strokeColor,
            },
          ]}
          tone={tone}
          className="h-50"
          showGrid
          showXAxis
          showYAxis={false}
          // Follower counts move by a few percent: fit the axis to the data, or the line looks flat.
          yDomain={['dataMin', 'dataMax']}
          gradient
        />
      </div>
    </Tile>
  )
}
