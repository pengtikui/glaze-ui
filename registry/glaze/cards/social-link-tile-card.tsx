import * as React from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { Tile } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SocialLinkTileCardProps {
  /** 社交平台预设（支持 65 个国内外主流平台），自动匹配品牌徽章与水印装饰 */
  platform?: SocialPlatformId
  /** 卡片主标题，如 小红书设计笔记 / GitHub 开源仓库 */
  title: string
  /** 副标题或域名 / Handle */
  handle: string
  /** 底部胶囊徽章文案，如 12.8W 获赞 / 4.6K Stars */
  badge?: string
  /** 自定义图标覆盖 */
  icon?: React.ReactNode
  /** 外部跳转链接 */
  href?: string
  /** 点击回调 */
  onClick?: () => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialLinkTileCard({
  platform = 'xiaohongshu',
  title,
  handle,
  badge,
  icon,
  href,
  onClick,
  tone = 'rose',
}: SocialLinkTileCardProps) {
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const WatermarkIcon = preset.Icon

  return (
    <Tile
      size="s"
      tone={tone}
      href={href}
      onClick={onClick}
      interactive
      className="justify-between gap-3"
    >
      {/* Subtle decorative corner watermark to accentuate platform personality */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-3 opacity-[0.07]"
        style={{ color: theme.ink }}
      >
        <WatermarkIcon size={88} weight="fill" />
      </span>

      <div className="relative flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="lg" icon={icon} />
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: theme.dark
              ? 'rgba(255,255,255,0.14)'
              : theme.bg === '#FFFFFF'
                ? '#F2F3F5'
                : 'rgba(255,255,255,0.72)',
            color: theme.ink,
          }}
        >
          <ArrowUpRight size={15} weight="bold" />
        </span>
      </div>

      <div className="relative flex min-w-0 flex-col gap-0.5">
        <span className="truncate font-glaze-display text-[18px] leading-snug font-extrabold">
          {title}
        </span>
        <span className="truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
          {handle}
        </span>
      </div>

      {badge && (
        <div className="relative">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-bold"
            style={{
              backgroundColor: theme.dark
                ? 'rgba(255,255,255,0.16)'
                : theme.bg === '#FFFFFF'
                  ? '#F6F7F9'
                  : 'rgba(255,255,255,0.78)',
              color: theme.ink,
            }}
          >
            {badge}
          </span>
        </div>
      )}
    </Tile>
  )
}
