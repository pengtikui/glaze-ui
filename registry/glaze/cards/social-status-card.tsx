import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRight } from '@phosphor-icons/react'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialStatusCardProps extends CardTileProps {
  /** 社交平台预设（支持 65 个国内外主流平台） */
  platform?: SocialPlatformId
  /** 平台名称覆盖 */
  platformName?: string
  /** 语义状态：normal 在线 / error 直播中 / info 正在听 / warning 离开 / disabled 离线 */
  status?: Status
  /** 状态胶囊文案，如 正在听歌 / 直播中 / 在线写代码 */
  statusLabel: string
  /** 当前活动主标题，如 Midnight City / 重构登录页 */
  activity: string
  /** 活动副说明，如 M83 · Hurry Up, We're Dreaming */
  detail?: string
  /** 持续时长或观看人数，如 已持续 24m / 1.4K 观看 */
  elapsed?: string
  /** 自定义图标覆盖 */
  icon?: React.ReactNode
  /** 点击跳转链接 */
  href?: string
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialStatusCard({
  platform = 'spotify',
  platformName,
  status = 'normal',
  statusLabel,
  activity,
  detail,
  elapsed,
  icon,
  href,
  tone = 'mint',
  size = 's',
  className,
  ...props
}: SocialStatusCardProps) {
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const sem = SEMANTIC_TOKENS[status]

  return (
    <Tile size={size} tone={tone} href={href} interactive={Boolean(href)} className={cn('justify-between gap-3', className)} data-slot="social-status-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <SocialPlatformBadge platform={platform} size="sm" icon={icon} />
          <span className="truncate text-[12px] font-semibold" style={{ color: theme.soft }}>
            {platformName ?? preset.label}
          </span>
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap"
          style={{
            backgroundColor:
              status === 'error'
                ? HUE_PALETTES.coral[500]
                : theme.dark
                  ? alpha(theme.ink, 16)
                  : theme.id === 'white'
                    ? sem.pillBg
                    : glass(0.72),
            color: status === 'error' ? 'var(--glaze-on-accent)' : theme.dark ? theme.ink : sem.ink,
          }}
        >
          <StatusDot status={status} size="sm" mode={status === 'disabled' ? 'static' : status === 'error' ? 'blink' : 'ripple'} style={{ color: status === 'error' ? 'var(--glaze-on-accent)' : undefined }} />
          <span>{statusLabel}</span>
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="line-clamp-2 font-glaze-display text-[22px] leading-snug font-semibold tracking-[-0.02em]">
          {activity}
        </div>
        {detail && (
          <div className="truncate text-[12px]" style={{ color: theme.soft }}>
            {detail}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-glaze-mono text-[12px] font-semibold" style={{ color: theme.soft }}>
          {elapsed ?? '刚刚更新'}
        </span>
        {href && <ArrowUpRight size={15} weight="bold" className="shrink-0" style={{ color: theme.ink }} />}
      </div>
    </Tile>
  )
}
