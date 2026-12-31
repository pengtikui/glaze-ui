import * as React from 'react'
import { cn } from 'cn'
import { CheckIcon, CloudArrowDownIcon, SparkleIcon, StarIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialAppDownloadCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** App store channel: appstore or googleplay */
  store?: 'appstore' | 'googleplay'
  /** App name */
  appName: string
  /** Developer or app subtitle */
  tagline?: string
  /** App category tag, e.g. Productivity · Free; omit to hide it; not shown in `s` */
  category?: string
  /** Star rating, e.g. 4.9; omit to hide it */
  rating?: string
  /** Rating count text, e.g. 3.2K ratings; omit to hide it */
  reviewCount?: string
  /** Version and size info, e.g. v2.4 · 42 MB; omit to hide it; not shown in `s` */
  versionInfo?: string
  /** Supported platform tags, e.g. ['iOS', 'macOS', 'iPadOS']; omit to hide them; not shown in `s` */
  devices?: string[]
  /** App icon URL (renders a pastel rounded app icon when not passed) */
  appIconSrc?: string
  /** App icon background */
  appIconHue?: Hue
  /** Store download link */
  href?: string
  /** Called when download is clicked */
  onDownload?: () => void
  /** Card tone */
  tone?: TileTone
}

export function SocialAppDownloadCard({
  store = 'appstore',
  appName,
  tagline,
  category,
  rating,
  reviewCount,
  versionInfo,
  devices = [],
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

  const small = size === 's'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-app-download-card" {...props}>
      <div className={cn('flex justify-between', small ? 'flex-wrap items-center gap-3' : 'items-start gap-3.5')}>
        <div className={cn('flex min-w-0 items-center gap-3.5', small && 'contents')}>
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-inner"
            style={{
              background: appIconSrc
                ? undefined
                : `linear-gradient(135deg, ${palette[300]} 0%, ${palette[500]} 100%)`,
              color: 'var(--glaze-on-inverse)',
            }}
          >
            {appIconSrc ? (
              <img src={appIconSrc} alt={appName} className="h-full w-full object-cover" />
            ) : (
              <SparkleIcon size={26} weight="fill" />
            )}
          </div>

          <div className={cn('min-w-0', small && 'order-last basis-full')}>
            <div className="flex items-center gap-2">
              <span className="truncate font-glaze-display text-xl leading-tight font-semibold">
                {appName}
              </span>
              <SocialPlatformBadge platform={store} size="xs" />
            </div>
            {tagline && (
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {tagline}
              </div>
            )}
            {(rating || reviewCount || versionInfo) && (
              <div className="mt-1 flex items-center gap-2 text-xs" style={{ color: theme.soft }}>
                {rating && (
                  <span className="inline-flex items-center gap-0.5 font-bold" style={{ color: theme.ink }}>
                    <StarIcon size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
                    <span>{rating}</span>
                  </span>
                )}
                {rating && reviewCount && <span>·</span>}
                {reviewCount && <span>{reviewCount}</span>}
                {versionInfo && !small && (
                  <span className="hidden sm:inline">
                    {rating || reviewCount ? '· ' : null}
                    {versionInfo}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleGet}
          className={`glaze-hit-area inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor:
              phase === 'done'
                ? theme.dark
                  ? alpha(theme.ink, 18)
                  : SEMANTIC_TOKENS.normal.pillBg
                : store === 'appstore'
                  ? HUE_PALETTES.sky[700]
                  : HUE_PALETTES.mint[700],
            color:
              phase === 'done'
                ? theme.dark
                  ? theme.ink
                  : SEMANTIC_TOKENS.normal.ink
                : 'var(--glaze-on-inverse)',
          }}
        >
          {phase === 'done' ? (
            <>
              <CheckIcon size={14} weight="bold" />
              <span>打开</span>
            </>
          ) : phase === 'loading' ? (
            <span>获取中...</span>
          ) : (
            <>
              <CloudArrowDownIcon size={15} weight="bold" />
              <span>{store === 'appstore' ? '获取' : '安装'}</span>
            </>
          )}
        </button>
      </div>

      {!small && (category || devices.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {category && (
            <span
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              {category}
            </span>
          )}

          {devices.length > 0 && (
            <div className="ms-auto flex items-center gap-1.5">
              {devices.map((dev) => (
                <span
                  key={dev}
                  className="rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium"
                  style={{ backgroundColor: chipBg, color: theme.ink }}
                >
                  {dev}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </Tile>
  )
}
