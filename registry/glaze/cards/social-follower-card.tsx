import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRight, Bell, BellRinging, Check, Plus, SealCheck } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialFollowerCardProps extends CardTileProps {
  /** 平台预设，自动匹配图标、颜色和默认动词 */
  platform?: SocialPlatformId
  /** 平台名称覆盖（默认取平台预设名） */
  platformName?: string
  /** 账号 Handle，如 @linmo_ui */
  handle: string
  /** 粉丝 / 订阅数大字展示，如 42.8K */
  followers: string
  /** 粉丝单位说明（默认取平台预设） */
  metricLabel?: string
  /** 近期增长标签，如 +1.2K */
  delta?: string
  /** 增长标签语义状态 */
  deltaStatus?: Status
  /** 是否展示认证徽章 */
  verified?: boolean
  /** 初始关注/订阅状态 */
  defaultFollowing?: boolean
  /** 是否展示更新提醒小铃铛按钮（适合 YouTube / B站 / 播客） */
  showBell?: boolean
  /** 可选 7 天微柱增长趋势数组（0–100） */
  trendBars?: number[]
  /** 关注按钮文案覆盖 */
  followLabel?: string
  /** 已关注按钮文案覆盖 */
  followingLabel?: string
  /** 自定义图标覆盖 */
  icon?: React.ReactNode
  /** 外部主页链接 */
  href?: string
  /** 关注状态切换回调 */
  onFollowChange?: (following: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialFollowerCard({
  platform = 'x',
  platformName,
  handle,
  followers,
  metricLabel,
  delta,
  deltaStatus = 'normal',
  verified = false,
  defaultFollowing = false,
  showBell = false,
  trendBars,
  followLabel,
  followingLabel,
  icon,
  href,
  onFollowChange,
  tone = 'white',
  size = 's',
  className,
  ...props
}: SocialFollowerCardProps) {
  const [following, setFollowing] = React.useState(defaultFollowing)
  const [bellOn, setBellOn] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const sem = SEMANTIC_TOKENS[deltaStatus]

  const actionText = following
    ? (followingLabel ?? preset.defaultActiveActionLabel)
    : (followLabel ?? preset.defaultActionLabel)

  const softBtnBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.68)

  const toggleFollow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const next = !following
    setFollowing(next)
    if (!next) setBellOn(false)
    onFollowChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-follower-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" icon={icon} />

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleFollow}
            aria-pressed={following}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? softBtnBg : theme.ink,
              color: following ? theme.ink : theme.onInk,
            }}
          >
            {following ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
            <span>{actionText}</span>
          </button>

          {showBell && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setBellOn((b) => !b)
              }}
              aria-pressed={bellOn}
              aria-label={bellOn ? '关闭更新提醒' : '开启更新提醒'}
              className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: bellOn ? HUE_PALETTES.peach[500] : softBtnBg,
                color: bellOn ? 'var(--glaze-on-accent)' : theme.ink,
              }}
            >
              {bellOn ? <BellRinging size={14} weight="fill" /> : <Bell size={14} weight="bold" />}
            </button>
          )}

          {href && !showBell && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`打开 ${platformName ?? preset.label}`}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
              style={{ backgroundColor: softBtnBg, color: theme.ink }}
            >
              <ArrowUpRight size={14} weight="bold" />
            </a>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-glaze-display text-[32px] leading-10 font-bold tracking-[-0.03em] tabular-nums">
              {followers}
            </span>
            {delta && (
              <span
                className="rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 16) : sem.pillBg,
                  color: theme.dark ? theme.ink : sem.ink,
                }}
              >
                {delta}
              </span>
            )}
          </div>
          <span className="text-[12px] font-medium" style={{ color: theme.soft }}>
            {platformName ?? preset.label} · {metricLabel ?? preset.defaultMetricLabel}
          </span>
        </div>

        {trendBars && trendBars.length > 0 && (
          <div className="flex h-8 items-end gap-0.5 pb-0.5" aria-hidden="true">
            {trendBars.slice(0, 7).map((val, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full"
                style={{
                  height: `${Math.max(20, Math.min(100, val))}%`,
                  backgroundColor:
                    idx === trendBars.length - 1
                      ? HUE_PALETTES[preset.hue][500]
                      : theme.dark
                        ? alpha(theme.ink, 22)
                        : HUE_PALETTES[preset.hue][100],
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex min-w-0 items-center gap-1">
        <span className="truncate font-glaze-mono text-[12px] font-semibold" style={{ color: theme.ink }}>
          {handle}
        </span>
        {verified && (
          <SealCheck
            size={14}
            weight="fill"
            className="shrink-0"
            style={{ color: theme.dark ? theme.ink : HUE_PALETTES[preset.hue][500] }}
          />
        )}
      </div>
    </Tile>
  )
}
