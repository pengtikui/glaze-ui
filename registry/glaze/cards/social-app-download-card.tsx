import * as React from 'react'
import { cn } from 'cn'
import { Check, CloudArrowDown, Sparkle, Star } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialAppDownloadCardProps extends CardTileProps {
  /** 应用商店渠道：appstore 或 googleplay */
  store?: 'appstore' | 'googleplay'
  /** 应用名称 */
  appName: string
  /** 开发者或应用副标题 */
  tagline?: string
  /** 应用分类标签，如 效率工具 · 免费 */
  category?: string
  /** 星级评分，如 4.9 */
  rating?: string
  /** 评分人数文案，如 3.2K 评分 */
  reviewCount?: string
  /** 版本与包体信息，如 v2.4 · 42 MB */
  versionInfo?: string
  /** 支持平台标签，如 ['iOS', 'macOS', 'iPadOS'] */
  devices?: string[]
  /** 应用图标 URL（不传时渲染柔彩圆角应用图标） */
  appIconSrc?: string
  /** 应用图标底色 */
  appIconHue?: Hue
  /** 商店下载链接 */
  href?: string
  /** 点击下载回调 */
  onDownload?: () => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialAppDownloadCard({
  store = 'appstore',
  appName,
  tagline,
  category = '效率工具 · 免费',
  rating = '4.9',
  reviewCount = '3.2K 评分',
  versionInfo = 'v2.4 · 42 MB',
  devices = ['iOS', 'macOS'],
  appIconSrc,
  appIconHue = 'sky',
  href,
  onDownload,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialAppDownloadCardProps) {
  const [phase, setPhase] = React.useState<'idle' | 'loading' | 'done'>('idle')
  const theme = TILE_THEMES[tone]
  const palette = HUE_PALETTES[appIconHue]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleGet = () => {
    if (phase === 'loading') return
    if (phase === 'done') {
      if (href) window.open(href, '_blank', 'noopener,noreferrer')
      return
    }
    setPhase('loading')
    onDownload?.()
    window.setTimeout(() => setPhase('done'), 900)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-app-download-card" {...props}>
      <div className="flex items-start justify-between gap-3.5">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-inner"
            style={{
              background: appIconSrc
                ? undefined
                : `linear-gradient(135deg, ${palette[300]} 0%, ${palette[500]} 100%)`,
              color: 'var(--glaze-on-accent)',
            }}
          >
            {appIconSrc ? (
              <img src={appIconSrc} alt={appName} className="h-full w-full object-cover" />
            ) : (
              <Sparkle size={26} weight="fill" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-glaze-display text-[22px] leading-tight font-semibold">
                {appName}
              </span>
              <SocialPlatformBadge platform={store} size="xs" />
            </div>
            {tagline && (
              <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                {tagline}
              </div>
            )}
            <div className="mt-1 flex items-center gap-2 font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
              <span className="inline-flex items-center gap-0.5 font-bold" style={{ color: theme.ink }}>
                <Star size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
                <span>{rating}</span>
              </span>
              <span>·</span>
              <span>{reviewCount}</span>
              <span className="hidden sm:inline">· {versionInfo}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGet}
          className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor:
              phase === 'done'
                ? theme.dark
                  ? alpha(theme.ink, 18)
                  : SEMANTIC_TOKENS.normal.pillBg
                : store === 'appstore'
                  ? HUE_PALETTES.sky[500]
                  : HUE_PALETTES.mint[500],
            color:
              phase === 'done'
                ? theme.dark
                  ? theme.ink
                  : SEMANTIC_TOKENS.normal.ink
                : 'var(--glaze-on-accent)',
          }}
        >
          {phase === 'done' ? (
            <>
              <Check size={14} weight="bold" />
              <span>打开</span>
            </>
          ) : phase === 'loading' ? (
            <span>获取中...</span>
          ) : (
            <>
              <CloudArrowDown size={15} weight="bold" />
              <span>{store === 'appstore' ? '获取' : '安装'}</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="rounded-full px-3 py-1 text-[12px] font-semibold"
          style={{ backgroundColor: chipBg, color: theme.soft }}
        >
          {category}
        </span>

        <div className="flex items-center gap-1.5">
          {devices.map((dev) => (
            <span
              key={dev}
              className="rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              {dev}
            </span>
          ))}
        </div>
      </div>
    </Tile>
  )
}
