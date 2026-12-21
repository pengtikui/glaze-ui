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
  /** Primary on-call name */
  name: string
  /** Role or responsibility */
  role: string
  /** Initials shown without an avatar */
  initials: string
  /** Avatar background */
  hue: Hue
  /** Avatar image URL */
  avatarSrc?: string
  /** Current response status */
  status?: Status
}

export interface OnCallSecondary {
  /** Secondary on-call name */
  name: string
  /** Initials shown without an avatar */
  initials: string
  /** Avatar background */
  hue: Hue
  /** Avatar image URL */
  avatarSrc?: string
}

export interface OnCallCardProps extends CardTileProps {
  /** On-call team name */
  team: string
  /** Schedule name */
  scheduleName?: string
  /** Primary on-call info */
  primary: OnCallPrimary
  /** Secondary on-call info */
  secondary?: OnCallSecondary
  /** Time until next handoff (e.g. "Handoff in 6 hours") */
  handoffIn: string
  /** Page button text */
  pageLabel?: string
  /** Called when the page on-call button is clicked */
  onPage?: () => void
  /** Card background */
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
