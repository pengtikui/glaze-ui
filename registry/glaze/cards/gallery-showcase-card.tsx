import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRightIcon, BookmarkSimpleIcon, CheckIcon, EyeIcon, HeartIcon, PlusIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface GalleryShowcaseItem {
  /** Unique ID */
  id: string
  /** Work or album title */
  title: string
  /** Count or category tag, e.g. `128 photos`, `UI Kit` */
  subtitle?: string
  /** Preview hue */
  hue: Hue
  /** Cover image URL (optional) */
  imageSrc?: string
  /** Preview layout style (portfolio mode) */
  artStyle?: 'ui-grid' | 'mobile-app' | 'palette' | 'typography'
  /** Like count (shows the like/save bar when passed) */
  likes?: number
  /** View count text */
  views?: string
  /** External link */
  href?: string
}

export interface GalleryShowcaseCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Card title (album mode) or author/studio name (portfolio mode) */
  title: string
  /** Subtitle or summary data, e.g. `482 photos` / `28 open files · 42K reuses` */
  subtitle?: string
  /** Account handle (optional, portfolio mode) */
  handle?: string
  /** Design platform preset (renders the platform badge and follow button when passed) */
  platform?: SocialPlatformId
  /** Gallery or work items: up to four are shown, two in `t` */
  items: GalleryShowcaseItem[]
  /** Follow state (controlled) */
  following?: boolean
  /** Default follow state */
  defaultFollowing?: boolean
  /** Called when follow is toggled */
  onFollowChange?: (following: boolean) => void
  /** Called when a work or album is clicked */
  onSelect?: (item: GalleryShowcaseItem) => void
  /** Called when the like state changes */
  onLikeChange?: (id: string, liked: boolean) => void
}

function PreviewArt({ style = 'ui-grid', hue }: { style?: GalleryShowcaseItem['artStyle']; hue: Hue }) {
  const p = HUE_PALETTES[hue]
  if (style === 'palette') {
    return (
      <div className="flex h-full w-full items-center justify-center gap-1.5 p-3">
        <span className="h-10 w-6 rounded-full" style={{ backgroundColor: p[300] }} />
        <span className="h-12 w-7 rounded-full" style={{ backgroundColor: p[500] }} />
        <span className="h-9 w-6 rounded-full" style={{ backgroundColor: p[700] }} />
        <span className="h-7 w-5 rounded-full glaze-glass-80" />
      </div>
    )
  }
  if (style === 'mobile-app') {
    return (
      <div className="flex h-full w-full items-end justify-center gap-2 px-3 pt-3">
        <div className="flex h-16 w-12 flex-col gap-1.5 rounded-t-control glaze-glass-90 p-1.5">
          <span className="h-2 w-6 rounded-full" style={{ backgroundColor: p[500] }} />
          <span className="h-4 w-full rounded-[4px]" style={{ backgroundColor: p[100] }} />
          <span className="h-2 w-8 rounded-full bg-glaze-n100" />
        </div>
        <div className="flex h-12 w-10 flex-col gap-1 rounded-t-control glaze-glass-70 p-1.5">
          <span className="h-2 w-5 rounded-full" style={{ backgroundColor: p[300] }} />
          <span className="h-3 w-full rounded-[4px]" style={{ backgroundColor: p[100] }} />
        </div>
      </div>
    )
  }
  if (style === 'typography') {
    return (
      <div className="flex h-full w-full items-center justify-between px-4 py-2">
        <span
          className="font-glaze-display text-3xl leading-none font-bold tracking-tight"
          style={{ color: p[700] }}
        >
          Aa
        </span>
        <div className="flex flex-col gap-1">
          <span className="h-2 w-12 rounded-full" style={{ backgroundColor: p[500] }} />
          <span className="h-1.5 w-9 rounded-full glaze-glass-85" />
          <span className="h-1.5 w-11 rounded-full glaze-glass-60" />
        </div>
      </div>
    )
  }
  return (
    <div className="grid h-full w-full grid-cols-3 gap-1.5 p-3">
      <span className="col-span-2 rounded-item glaze-glass-85" />
      <span className="rounded-item" style={{ backgroundColor: p[300] }} />
      <span className="rounded-item" style={{ backgroundColor: p[500] }} />
      <span className="col-span-2 rounded-item glaze-glass-65" />
    </div>
  )
}

export function GalleryShowcaseCard({
  title,
  subtitle,
  handle,
  platform,
  items,
  following: controlledFollowing,
  defaultFollowing = false,
  onFollowChange,
  onSelect,
  onLikeChange,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: GalleryShowcaseCardProps) {
  const [innerFollowing, setInnerFollowing] = React.useState(defaultFollowing)
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({})
  const [savedIds, setSavedIds] = React.useState<Record<string, boolean>>({})

  const isFollowing = controlledFollowing ?? innerFollowing
  const theme = TILE_THEMES[tone]
  const preset = platform ? getSocialPlatform(platform) : null
  const isShowcaseMode = Boolean(platform || items.some((it) => it.likes !== undefined || it.artStyle))

  const softSurface = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const toggleFollow = () => {
    const next = !isFollowing
    if (controlledFollowing === undefined) setInnerFollowing(next)
    onFollowChange?.(next)
  }

  const tall = size === 't'
  const shown = items.slice(0, tall ? 2 : 4)
  const grid = tall ? 'auto-rows-fr' : size === 'f' ? 'grid-cols-1 @sm:grid-cols-2 @3xl:grid-cols-4' : 'grid-cols-2'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="gallery-showcase-card"
      className={cn('justify-between gap-4', size === 'f' && '@container', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {platform && <SocialPlatformBadge platform={platform} size="md" />}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className={cn('truncate font-glaze-display font-semibold', isShowcaseMode ? 'text-base' : 'text-xl')}>
                {title}
              </span>
              {handle && !tall && (
                <span className="truncate font-glaze-mono text-xs" style={{ color: theme.soft }}>
                  {handle}
                </span>
              )}
            </div>
            {isShowcaseMode && subtitle && (
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {preset ? `${preset.label} · ${subtitle}` : subtitle}
              </div>
            )}
          </div>
        </div>

        {onFollowChange ? (
          <button
            type="button"
            onClick={toggleFollow}
            aria-pressed={isFollowing}
            aria-label={tall ? '关注' : undefined}
            className={cn(
              'glaze-hit-area inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full text-xs font-medium whitespace-nowrap glaze-focus',
              tall ? 'w-8' : 'px-3',
              PRESS_CLASS,
            )}
            style={{
              backgroundColor: isFollowing ? softSurface : theme.ink,
              color: isFollowing ? theme.ink : theme.onInk,
            }}
          >
            {isFollowing ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
            {!tall && <span>{isFollowing ? '已关注' : '关注'}</span>}
          </button>
        ) : !isShowcaseMode && subtitle ? (
          <span className="shrink-0 text-xs font-medium" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        ) : null}
      </div>

      {isShowcaseMode ? (
        <div className={cn('grid flex-1 gap-2.5', grid)}>
          {shown.map((shot) => {
            const p = HUE_PALETTES[shot.hue]
            const liked = Boolean(likedIds[shot.id])
            const saved = Boolean(savedIds[shot.id])
            return (
              <div
                key={shot.id}
                className="flex flex-col justify-between overflow-hidden rounded-inner p-2"
                style={{ backgroundColor: softSurface }}
              >
                <button
                  type="button"
                  onClick={() => onSelect?.(shot)}
                  className={cn(
                    'group relative w-full cursor-pointer overflow-hidden rounded-inner text-start glaze-focus',
                    tall ? 'min-h-24 flex-1' : size === 'f' ? 'h-36' : 'h-24',
                  )}
                  style={{
                    background: shot.imageSrc
                      ? undefined
                      : `linear-gradient(135deg, ${p[100]} 0%, ${p[300]} 100%)`,
                  }}
                >
                  {shot.imageSrc ? (
                    <img
                      src={shot.imageSrc}
                      alt={shot.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <PreviewArt style={shot.artStyle} hue={shot.hue} />
                  )}
                  {shot.subtitle && (
                    <span className="absolute top-1.5 left-1.5 rounded-full glaze-glass-85 px-2 py-0.5 text-2xs font-medium text-glaze-n900">
                      {shot.subtitle}
                    </span>
                  )}
                  <span className="absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full glaze-glass-85 text-glaze-n900 opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRightIcon size={12} weight="bold" />
                  </span>
                </button>

                <div className="mt-2 flex items-center justify-between gap-1.5 px-1">
                  <span className="truncate text-sm font-semibold">{shot.title}</span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {shot.likes !== undefined && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = !liked
                          setLikedIds((prev) => ({ ...prev, [shot.id]: next }))
                          onLikeChange?.(shot.id, next)
                        }}
                        aria-pressed={liked}
                        className="inline-flex cursor-pointer items-center gap-0.5 text-2xs font-medium tabular-nums"
                        style={{ color: liked ? HUE_PALETTES.rose[500] : theme.soft }}
                      >
                        <HeartIcon size={12} weight={liked ? 'fill' : 'bold'} />
                        <span>{shot.likes + (liked ? 1 : 0)}</span>
                      </button>
                    )}
                    {shot.views && !tall && (
                      <span
                        className="hidden items-center gap-0.5 text-2xs tabular-nums sm:inline-flex"
                        style={{ color: theme.soft }}
                      >
                        <EyeIcon size={12} />
                        {shot.views}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setSavedIds((prev) => ({ ...prev, [shot.id]: !saved }))}
                      aria-pressed={saved}
                      aria-label={saved ? '取消收藏' : '收藏'}
                      className="inline-flex cursor-pointer items-center justify-center"
                      style={{ color: saved ? theme.accent : theme.soft }}
                    >
                      <BookmarkSimpleIcon size={13} weight={saved ? 'fill' : 'bold'} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className={cn('grid flex-1 gap-3', grid, size === 'f' && 'auto-rows-[minmax(8rem,1fr)]')}>
          {shown.map((al) => (
            <button
              key={al.id}
              type="button"
              onClick={() => onSelect?.(al)}
              className="flex cursor-pointer flex-col justify-end overflow-hidden rounded-overlay p-4 text-start transition-transform duration-200 hover:-translate-y-0.5 glaze-focus"
              style={{
                backgroundColor: HUE_PALETTES[al.hue][100],
                color: HUE_PALETTES[al.hue][900],
              }}
            >
              <div className="font-glaze-display text-base font-semibold">{al.title}</div>
              {al.subtitle && (
                <div className="text-xs" style={{ color: HUE_PALETTES[al.hue][700] }}>
                  {al.subtitle}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </Tile>
  )
}
