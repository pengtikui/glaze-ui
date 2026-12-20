import * as React from 'react'
import { ArrowUpRight, CalendarBlank } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface SubscriptionPlanCardProps extends CardTileProps {
  /** 当前套餐名称 */
  planName: string
  /** 订阅状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 套餐价格展示（如 "¥299"） */
  price: string
  /** 计费周期（如 "/ 月"、"/ 年"） */
  cycle?: string
  /** 下次续费或到期日期 */
  renewalDate: string
  /** 已使用席位数 */
  seatsUsed: number
  /** 席位上限 */
  seatsTotal: number
  /** 升级或管理按钮文案 */
  upgradeLabel?: string
  /** 点击升级或管理按钮时触发 */
  onUpgrade?: () => void
  /** 卡片底色 */
  tone?: TileTone
}

export function SubscriptionPlanCard({
  planName,
  status = 'normal',
  statusLabel = '生效中',
  price,
  cycle = '/ 月',
  renewalDate,
  seatsUsed,
  seatsTotal,
  upgradeLabel = '升级套餐',
  onUpgrade,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SubscriptionPlanCardProps) {
  const theme = TILE_THEMES[tone]
  const safeTotal = Math.max(1, seatsTotal)
  const ratio = seatsUsed / safeTotal
  const seatHue: Hue | undefined =
    ratio >= 0.9 ? 'coral' : ratio >= 0.75 ? 'peach' : undefined

  const panelBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="subscription-plan-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate font-glaze-display text-[17px] font-semibold text-(--tile-ink)">
            {planName}
          </span>
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        </div>
        <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
          <span className="font-glaze-display text-[24px] leading-none font-bold tabular-nums text-(--tile-ink)">
            {price}
          </span>
          <span className="text-[12px] font-medium text-(--tile-soft)">{cycle}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-inner px-4 py-3" style={{ backgroundColor: panelBg }}>
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium text-(--tile-soft)">席位用量</span>
          <span className="font-glaze-mono font-semibold tabular-nums text-(--tile-ink)">
            {seatsUsed} / {seatsTotal}
          </span>
        </div>
        <Progress
          value={Math.min(safeTotal, Math.max(0, seatsUsed))}
          max={safeTotal}
          hue={seatHue}
          size="sm"
          aria-label="席位用量"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[12px] text-(--tile-soft)">
          <CalendarBlank size={14} weight="bold" className="shrink-0" />
          <span className="truncate tabular-nums">下次续费 {renewalDate}</span>
        </span>
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'primary'}
          onClick={onUpgrade}
        >
          <span>{upgradeLabel}</span>
          <ArrowUpRight size={14} weight="bold" />
        </Button>
      </div>
    </Tile>
  )
}
