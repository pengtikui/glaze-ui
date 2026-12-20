import * as React from 'react'
import { BellRinging, Clock } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface OnCallPrimary {
  /** 主值班人姓名 */
  name: string
  /** 岗位或职责 */
  role: string
  /** 无头像时的姓名缩写 */
  initials: string
  /** 头像底色 */
  hue: Hue
  /** 头像图片地址 */
  avatarSrc?: string
  /** 当前响应状态 */
  status?: Status
}

export interface OnCallSecondary {
  /** 备班人姓名 */
  name: string
  /** 无头像时的姓名缩写 */
  initials: string
  /** 头像底色 */
  hue: Hue
  /** 头像图片地址 */
  avatarSrc?: string
}

export interface OnCallCardProps extends CardTileProps {
  /** 值班团队名称 */
  team: string
  /** 排班表名称 */
  scheduleName?: string
  /** 主值班人信息 */
  primary: OnCallPrimary
  /** 备班人信息 */
  secondary?: OnCallSecondary
  /** 距离下次交班时间（如 "6 小时后交班"） */
  handoffIn: string
  /** 呼叫按钮文案 */
  pageLabel?: string
  /** 点击呼叫值班按钮时触发 */
  onPage?: () => void
  /** 卡片底色 */
  tone?: TileTone
}

export function OnCallCard({
  team,
  scheduleName,
  primary,
  secondary,
  handoffIn,
  pageLabel = '呼叫值班',
  onPage,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: OnCallCardProps) {
  const theme = TILE_THEMES[tone]
  const panelBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="on-call-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <StatusDot status={primary.status ?? 'normal'} mode="ripple" size="sm" />
          <span className="truncate font-glaze-display text-[17px] font-semibold text-(--tile-ink)">
            {team}
          </span>
          {scheduleName && (
            <span className="truncate text-[12px] text-(--tile-soft)">{scheduleName}</span>
          )}
        </div>
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'danger'}
          onClick={onPage}
        >
          <BellRinging size={14} weight="bold" />
          <span>{pageLabel}</span>
        </Button>
      </div>

      <div
        className="flex items-center gap-3 rounded-inner px-4 py-3"
        style={{ backgroundColor: panelBg }}
      >
        <Avatar hue={primary.hue} size="md">
          {primary.avatarSrc && <AvatarImage src={primary.avatarSrc} alt={primary.name} />}
          <AvatarFallback>{primary.initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-[15px] font-semibold text-(--tile-ink)">
              {primary.name}
            </span>
            <HueTag hue="mint" size="xs">
              主值班
            </HueTag>
          </div>
          <div className="mt-0.5 truncate text-[12px] text-(--tile-soft)">{primary.role}</div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-[12px]">
        {secondary ? (
          <div className="flex min-w-0 items-center gap-2">
            <Avatar hue={secondary.hue} size="xs">
              {secondary.avatarSrc && (
                <AvatarImage src={secondary.avatarSrc} alt={secondary.name} />
              )}
              <AvatarFallback>{secondary.initials}</AvatarFallback>
            </Avatar>
            <span className="truncate text-(--tile-soft)">
              备班 <strong className="font-semibold text-(--tile-ink)">{secondary.name}</strong>
            </span>
          </div>
        ) : (
          <span />
        )}
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap tabular-nums text-(--tile-soft)">
          <Clock size={13} weight="bold" />
          <span>{handoffIn}</span>
        </span>
      </div>
    </Tile>
  )
}
