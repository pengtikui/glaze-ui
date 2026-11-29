import * as React from 'react'
import { Check, Plus } from '@phosphor-icons/react'
import { AvatarGroup, type AvatarGroupItem } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { SEMANTIC_TOKENS, TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SocialCommunityInviteCardProps {
  /** 社区平台（如 discord / telegram / zsxq / qq / slack / feishu / wechat） */
  platform?: SocialPlatformId
  /** 社区 / 频道 / 星球名称 */
  communityName: string
  /** 一句话说明 */
  subtitle?: string
  /** 当前在线人数文案，如 348 在线 */
  onlineCount: string
  /** 总成员数文案，如 12.4K 成员 */
  memberCount: string
  /** 活跃成员头像组 */
  members?: AvatarGroupItem[]
  /** 邀请链接 */
  inviteUrl?: string
  /** 加入切换回调 */
  onJoinChange?: (joined: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

const DEFAULT_MEMBERS: AvatarGroupItem[] = [
  { label: '林', hue: 'sky' },
  { label: '周', hue: 'rose' },
  { label: '陈', hue: 'mint' },
  { label: '许', hue: 'peach' },
]

export function SocialCommunityInviteCard({
  platform = 'discord',
  communityName,
  subtitle = '设计系统与前端交流社区',
  onlineCount,
  memberCount,
  members = DEFAULT_MEMBERS,
  inviteUrl,
  onJoinChange,
  tone = 'periwinkle',
}: SocialCommunityInviteCardProps) {
  const [joined, setJoined] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)

  const chipBg = theme.dark
    ? 'rgba(255,255,255,0.14)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.72)'

  const handleJoin = () => {
    const next = !joined
    setJoined(next)
    onJoinChange?.(next)
    if (next && inviteUrl) {
      window.open(inviteUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <Tile size="s" tone={tone} className="justify-between gap-3">
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" />
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{
            backgroundColor: theme.dark ? 'rgba(255,255,255,0.16)' : SEMANTIC_TOKENS.normal.pillBg,
            color: theme.dark ? '#FFFFFF' : SEMANTIC_TOKENS.normal.ink,
          }}
        >
          <StatusDot status="normal" size="sm" animated />
          <span>{onlineCount}</span>
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate font-glaze-display text-[17px] leading-snug font-extrabold">
          {communityName}
        </span>
        <span className="truncate text-[12px]" style={{ color: theme.soft }}>
          {subtitle} · {memberCount}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <AvatarGroup
          items={members}
          max={3}
          size="xs"
          ringColor={theme.bg}
          overflowBg={chipBg}
          overflowFg={theme.ink}
        />

        <button
          type="button"
          onClick={handleJoin}
          aria-pressed={joined}
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-[11.5px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: joined ? chipBg : theme.dark ? '#FFFFFF' : theme.ink,
            color: joined ? theme.ink : theme.dark ? '#1B1F27' : '#FFFFFF',
          }}
        >
          {joined ? <Check size={12} weight="bold" /> : <Plus size={12} weight="bold" />}
          <span>{joined ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
        </button>
      </div>
    </Tile>
  )
}
