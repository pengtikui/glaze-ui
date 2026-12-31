import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialPlatformRowItem {
  id: string
  platform: SocialPlatformId
  label?: string
  followers: string
  delta?: string
  hue?: Hue
  href?: string
}

export interface SocialPlatformRowCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Card title, e.g. Followers by platform */
  title?: string
  /** Total followers across platforms, e.g. 286.4K */
  totalFollowers: string
  /** Overall growth tag, e.g. +6.8% */
  totalDelta?: string
  /** Semantic status of overall growth */
  deltaStatus?: Status
  /** 3–4 core social platform entries */
  platforms: SocialPlatformRowItem[]
  /** Called when a platform entry is clicked */
  onPlatformClick?: (item: SocialPlatformRowItem) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialPlatformRowCard({
  title = '全平台粉丝',
  totalFollowers,
  totalDelta,
  deltaStatus = 'normal',
  platforms,
  onPlatformClick,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialPlatformRowCardProps) {
  const theme = TILE_THEMES[tone]
  const sem = SEMANTIC_TOKENS[deltaStatus]
  const items = platforms.slice(0, 4)

  const cellBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-platform-row-card" {...props}>
      <div className={cn('flex justify-between gap-3', tall ? 'items-end' : 'items-baseline')}>
        <div className={cn('flex min-w-0', tall ? 'flex-col gap-1.5' : 'items-baseline gap-2.5')}>
          <span className="truncate text-sm font-semibold" style={{ color: theme.soft }}>
            {title}
          </span>
          <span className="font-glaze-display text-3xl leading-none font-bold tracking-tight tabular-nums">
            {totalFollowers}
          </span>
        </div>

        {totalDelta && (
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
            style={{
              backgroundColor: theme.dark ? alpha(theme.ink, 16) : sem.pillBg,
              color: theme.dark ? theme.ink : sem.ink,
            }}
          >
            <bdi dir="ltr">{totalDelta}</bdi>
          </span>
        )}
      </div>

      <div
        className={cn('grid gap-2.5', tall && 'flex-1 auto-rows-fr')}
        style={{ gridTemplateColumns: tall ? undefined : `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))` }}
      >
        {items.map((item) => {
          const preset = getSocialPlatform(item.platform)

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onPlatformClick?.(item)
                if (item.href) {
                  window.open(item.href, '_blank', 'noopener,noreferrer')
                }
              }}
              className={cn(
                'group flex min-w-0 cursor-pointer gap-2.5 rounded-inner p-3 text-start transition-colors hover:brightness-[0.97] glaze-focus',
                tall ? 'items-center' : 'flex-col',
              )}
              style={{ backgroundColor: cellBg }}
            >
              <div className={cn('flex items-center justify-between gap-1.5', tall && 'contents')}>
                <SocialPlatformBadge platform={item.platform} size="sm" />
                {item.delta && (
                  <span
                    className={cn('truncate text-xs font-medium', tall && 'order-last shrink-0')}
                    style={{ color: theme.dark ? alpha(theme.ink, 78) : SEMANTIC_TOKENS.normal.ink }}
                  >
                    <bdi dir="ltr">{item.delta}</bdi>
                  </span>
                )}
              </div>
              <div className={cn('min-w-0', tall && 'flex-1')}>
                <div
                  className="truncate font-glaze-display text-base leading-tight font-semibold tabular-nums"
                  style={{ color: theme.ink }}
                >
                  {item.followers}
                </div>
                <div className="truncate text-xs font-medium" style={{ color: theme.soft }}>
                  {item.label ?? preset.label}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </Tile>
  )
}
