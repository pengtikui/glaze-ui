import * as React from 'react'
import { cn } from 'cn'
import { Check, Plus } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialCommunityInviteCardProps extends CardTileProps {
  /** Community platform (e.g. discord / telegram / zsxq / qq / slack / feishu / wechat) */
  platform?: SocialPlatformId
  /** Community, channel or group name */
  communityName: string
  /** One-line description */
  subtitle?: string
  /** Online count text, e.g. 348 online */
  onlineCount: string
  /** Total member count text, e.g. 12.4K members */
  memberCount: string
  /** Avatars of active members */
  members?: { label: string; hue: Hue; src?: string }[]
  /** Invite link */
  inviteUrl?: string
  /** Called when join is toggled */
  onJoinChange?: (joined: boolean) => void
  /** Card tone */
  tone?: TileTone
}

const DEFAULT_MEMBERS: { label: string; hue: Hue; src?: string }[] = [
  { label: '林', hue: 'sky' },
  { label: '周', hue: 'rose' },
  { label: '陈', hue: 'mint' },
  { label: '许', hue: 'peach' },
]

export function SocialCommunityInviteCard({
  platform = 'discord',
  communityName,
  subtitle,
  onlineCount,
  memberCount,
  members = DEFAULT_MEMBERS,
  inviteUrl,
  onJoinChange,
  tone = 'periwinkle',
  size = 's',
  className,
  ...props
}: SocialCommunityInviteCardProps) {
  const [joined, setJoined] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleJoin = () => {
    const next = !joined
    setJoined(next)
    onJoinChange?.(next)
    if (next && inviteUrl) {
      window.open(inviteUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-community-invite-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" />
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
          style={{
            backgroundColor: theme.dark ? alpha(theme.ink, 16) : SEMANTIC_TOKENS.normal.pillBg,
            color: theme.dark ? theme.ink : SEMANTIC_TOKENS.normal.ink,
          }}
        >
          <StatusDot status="normal" size="sm" mode="ripple" />
          <span>{onlineCount}</span>
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate font-glaze-display text-[17px] leading-snug font-semibold">
          {communityName}
        </span>
        <span className="truncate text-[12px]" style={{ color: theme.soft }}>
          {subtitle ? `${subtitle} · ` : ''}
          {memberCount}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <AvatarGroup>
          {members.slice(0, 3).map((m, idx) => (
            <Avatar key={idx} hue={m.hue} size="xs">
              {m.src && <AvatarImage src={m.src} alt={m.label} />}
              <AvatarFallback>{m.label}</AvatarFallback>
            </Avatar>
          ))}
          {members.length > 3 && (
            <AvatarGroupCount size="xs" style={{ backgroundColor: chipBg, color: theme.ink }}>
              +{members.length - 3}
            </AvatarGroupCount>
          )}
        </AvatarGroup>

        <button
          type="button"
          onClick={handleJoin}
          aria-pressed={joined}
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: joined ? chipBg : theme.ink,
            color: joined ? theme.ink : theme.onInk,
          }}
        >
          {joined ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
          <span>{joined ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
        </button>
      </div>
    </Tile>
  )
}
