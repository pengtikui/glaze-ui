import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  TILE_THEMES,
  alpha,
  glass,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface GeoRegionCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Optional subtitle on the right */
  subtitle?: string
  /** Summary metric value text */
  totalValue: string
  /** Summary metric unit */
  unit?: string
  /** Region distribution data */
  regions: GeoRegionItem[]
  /** Called when a region row is clicked */
  onSelect?: (code: string) => void
}

export interface GeoRegionItem {
  /** Region code (e.g. `CN`, `US`, `EU`) */
  code: string
  /** Region name */
  name: string
  /** Region metric value text */
  value: string
  /** Region share percentage (0–100) */
  percent: number
  /** Optional change text (e.g. `+12.4%`) */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Hue of the region bar and code badge */
  hue?: Hue
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function GeoRegionCard({
  title,
  subtitle,
  totalValue,
  unit,
  regions,
  onSelect,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: GeoRegionCardProps) {
  const theme = TILE_THEMES[tone]
  const [selectedCode, setSelectedCode] = React.useState<string | undefined>(undefined)

  const selectedBg = theme.dark
    ? alpha(theme.ink, 12)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.62)

  const hoverBg = theme.dark
    ? alpha(theme.ink, 7)
    : theme.id === 'white'
      ? alpha('var(--glaze-n25)', 75)
      : glass(0.38)

  const handleSelect = (code: string) => {
    setSelectedCode(code)
    onSelect?.(code)
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="geo-region-card"
      className={cn('justify-start gap-3.5', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium" style={{ color: theme.soft }}>
            {title}
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="truncate font-glaze-display text-3xl leading-none font-bold tracking-tight tabular-nums">
              {totalValue}
            </span>
            {unit && (
              <span className="shrink-0 text-sm font-semibold" style={{ color: theme.soft }}>
                {unit}
              </span>
            )}
          </div>
        </div>

        {subtitle && (
          <span className="shrink-0 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <div
        className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-0.5"
        style={{ '--region-hover': hoverBg } as React.CSSProperties}
      >
        {regions.map((region) => {
          const hue = region.hue ?? 'accent'
          const deltaHue = DELTA_HUES[region.deltaStatus ?? 'normal']
          const palette = HUE_PALETTES[hue]
          const clampedPct = Math.min(100, Math.max(0, region.percent))
          const isSelected = selectedCode === region.code

          const badgeBg = theme.dark
            ? alpha(palette[500], 24)
            : theme.id === 'white'
              ? palette[100]
              : glass(0.68)

          const badgeInk = theme.dark ? palette[300] : palette[700]

          return (
            <button
              key={region.code}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(region.code)}
              className={cn(
                'flex w-full shrink-0 cursor-pointer flex-col gap-1.5 rounded-control border-0 bg-transparent px-2.5 py-2 text-left text-inherit outline-none',
                'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                !isSelected && 'hover:bg-(--region-hover)',
              )}
              style={{ backgroundColor: isSelected ? selectedBg : undefined }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="w-10 shrink-0 rounded-icon py-0.5 text-center font-glaze-mono text-2xs font-medium tracking-wide uppercase"
                    style={{ backgroundColor: badgeBg, color: badgeInk }}
                  >
                    {region.code}
                  </span>
                  <span className="truncate text-sm font-semibold">{region.name}</span>
                </div>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap tabular-nums">
                  {region.delta && (
                    <span
                      className="text-xs font-medium"
                      style={{
                        color: deltaHue
                          ? HUE_PALETTES[deltaHue][theme.dark ? 300 : 700]
                          : theme.soft,
                      }}
                    >
                      {region.delta}
                    </span>
                  )}
                  <span className="font-glaze-display text-sm font-semibold">
                    {region.value}
                  </span>
                  <span
                    className="w-10 text-right font-glaze-mono text-xs"
                    style={{ color: theme.soft }}
                  >
                    {region.percent}%
                  </span>
                </div>
              </div>

              <div
                className="h-1.5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: theme.track }}
              >
                <div
                  className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${clampedPct}%`,
                    backgroundColor: palette[500],
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>
    </Tile>
  )
}
