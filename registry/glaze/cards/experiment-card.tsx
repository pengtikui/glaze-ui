import * as React from 'react'
import { Flask, RocketLaunch, Trophy } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface ExperimentVariant {
  /** 分组唯一标识 */
  id: string
  /** 分组名称（如 "对照组 A"、"实验组 B"） */
  name: string
  /** 核心指标展示值（如 "4.82%"） */
  rate: string
  /** 对比条占比（0–100） */
  percent: number
  /** 样本量说明（如 "12.4k 样本"） */
  samples: string
  /** 是否为胜出分组 */
  winner?: boolean
  /** 分组条颜色 */
  hue?: Hue
}

export interface ExperimentCardProps extends CardTileProps {
  /** 实验名称 */
  title: string
  /** 实验状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 统计置信度（如 "98.4%"） */
  confidence: string
  /** 相对提升幅度（如 "+14.2%"） */
  uplift: string
  /** 实验分组列表 */
  variants: ExperimentVariant[]
  /** 发布按钮文案 */
  shipLabel?: string
  /** 点击发布胜出分组时触发 */
  onShip?: (variantId: string) => void
  /** 卡片底色 */
  tone?: TileTone
}

export function ExperimentCard({
  title,
  status = 'normal',
  statusLabel = '已显著',
  confidence,
  uplift,
  variants,
  shipLabel = '全量发布',
  onShip,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ExperimentCardProps) {
  const theme = TILE_THEMES[tone]
  const isNegative = uplift.trim().startsWith('-')
  const upliftColor = isNegative
    ? HUE_PALETTES.coral[theme.dark ? 300 : 700]
    : HUE_PALETTES.mint[theme.dark ? 300 : 700]
  const winnerVariant = variants.find((v) => v.winner) ?? variants[variants.length - 1]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="experiment-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Flask size={17} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-[17px] font-semibold text-(--tile-ink)">
            {title}
          </span>
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span
            className="font-glaze-display text-[18px] leading-none font-bold tabular-nums"
            style={{ color: upliftColor }}
          >
            {uplift}
          </span>
          <span className="mt-1 text-[11px] whitespace-nowrap tabular-nums text-(--tile-soft)">
            置信度 {confidence}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {variants.map((variant) => {
          const barColor = variant.hue
            ? HUE_PALETTES[variant.hue][500]
            : variant.winner
              ? HUE_PALETTES.mint[500]
              : theme.mutedBar
          const pct = Math.max(0, Math.min(100, variant.percent))

          return (
            <div key={variant.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="truncate font-semibold text-(--tile-ink)">
                    {variant.name}
                  </span>
                  {variant.winner && (
                    <HueTag hue={variant.hue ?? 'mint'} size="xs">
                      <Trophy size={11} weight="bold" />
                      <span>胜出</span>
                    </HueTag>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap tabular-nums">
                  <span className="text-(--tile-soft)">{variant.samples}</span>
                  <span className="font-glaze-mono font-semibold text-(--tile-ink)">
                    {variant.rate}
                  </span>
                </div>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: theme.track }}
              >
                <div
                  className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${pct}%`, backgroundColor: barColor }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {onShip && winnerVariant && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="truncate text-[12px] text-(--tile-soft)">
            建议发布：{winnerVariant.name}
          </span>
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            onClick={() => onShip(winnerVariant.id)}
          >
            <RocketLaunch size={14} weight="bold" />
            <span>{shipLabel}</span>
          </Button>
        </div>
      )}
    </Tile>
  )
}
