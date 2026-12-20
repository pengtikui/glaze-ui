import * as React from 'react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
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
  /** 卡片标题 */
  title: string
  /** 可选右侧副标题 */
  subtitle?: string
  /** 汇总指标数值文本 */
  totalValue: string
  /** 汇总指标单位 */
  unit?: string
  /** 区域分布数据列表 */
  regions: GeoRegionItem[]
  /** 点击区域行时的回调 */
  onSelect?: (code: string) => void
}

export interface GeoRegionItem {
  /** 区域代码（如 `CN`、`US`、`EU`） */
  code: string
  /** 区域名称 */
  name: string
  /** 区域指标数值文本 */
  value: string
  /** 区域占比百分比（0–100） */
  percent: number
  /** 可选变化幅度文本（如 `+12.4%`） */
  delta?: string
  /** 变化胶囊语义状态 */
  deltaStatus?: Status
  /** 区域进度条与代码徽章色系 */
  hue?: Hue
}

const DEFAULT_HUES: Hue[] = [
  'periwinkle',
  'sky',
  'aqua',
  'mint',
  'peach',
  'lilac',
  'rose',
  'coral',
]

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
          <div className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
            {title}
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="truncate font-glaze-display text-[32px] leading-none font-bold tracking-[-0.03em] tabular-nums">
              {totalValue}
            </span>
            {unit && (
              <span className="shrink-0 text-[14px] font-semibold" style={{ color: theme.soft }}>
                {unit}
              </span>
            )}
          </div>
        </div>

        {subtitle && (
          <span className="shrink-0 text-[12px] whitespace-nowrap" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <div
        className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-0.5"
        style={{ '--region-hover': hoverBg } as React.CSSProperties}
      >
        {regions.map((region, idx) => {
          const hue = region.hue ?? DEFAULT_HUES[idx % DEFAULT_HUES.length]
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
                'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-inset',
                !isSelected && 'hover:bg-(--region-hover)',
              )}
              style={{ backgroundColor: isSelected ? selectedBg : undefined }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="w-10 shrink-0 rounded-icon py-0.5 text-center font-glaze-mono text-[11px] font-bold tracking-wider uppercase"
                    style={{ backgroundColor: badgeBg, color: badgeInk }}
                  >
                    {region.code}
                  </span>
                  <span className="truncate text-[14px] font-semibold">{region.name}</span>
                </div>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap tabular-nums">
                  {region.delta && (
                    <StatusPill
                      status={region.deltaStatus ?? 'normal'}
                      showDot={false}
                      size="sm"
                    >
                      {region.delta}
                    </StatusPill>
                  )}
                  <span className="font-glaze-display text-[14px] font-semibold">
                    {region.value}
                  </span>
                  <span
                    className="w-10 text-right font-glaze-mono text-[12px]"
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
