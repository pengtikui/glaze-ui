import * as React from 'react'
import { ArrowUpRight, BookmarkSimple, Check, Eye, Heart, Plus } from '@phosphor-icons/react'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface DesignShowcaseShot {
  id: string
  title: string
  /** 作品类型标签，如 UI Kit / 图标体系 / 动效原稿 */
  tag?: string
  likes: number
  views?: string
  /** 自定义封面图 URL（不传时渲染风格化设计稿缩略预览） */
  imageSrc?: string
  /** 缩略预览色相 */
  hue: Hue
  /** 预览版式风格，体现不同设计作品质感 */
  artStyle?: 'ui-grid' | 'mobile-app' | 'palette' | 'typography'
  href?: string
}

export interface SocialDesignShowcaseCardProps {
  /** 设计平台（推荐 figma / dribbble / behance / xiaohongshu / framer） */
  platform?: SocialPlatformId
  /** 作者或工作室名称 */
  author: string
  /** 账号 Handle */
  handle: string
  /** 汇总数据，如 28 个开源文件 · 42K 复用 */
  summary: string
  /** 4 张精选设计作品 */
  shots: DesignShowcaseShot[]
  /** 关注切换回调 */
  onFollowChange?: (following: boolean) => void
  /** 点击作品回调 */
  onShotClick?: (shot: DesignShowcaseShot) => void
  /** 卡片色调 */
  tone?: TileTone
}

function ShotPreviewArt({ style = 'ui-grid', hue }: { style?: DesignShowcaseShot['artStyle']; hue: Hue }) {
  const p = HUE_PALETTES[hue]
  if (style === 'palette') {
    return (
      <div className="flex h-full w-full items-center justify-center gap-1.5 p-3">
        <span className="h-10 w-6 rounded-full" style={{ backgroundColor: p[300] }} />
        <span className="h-12 w-7 rounded-full" style={{ backgroundColor: p[500] }} />
        <span className="h-9 w-6 rounded-full" style={{ backgroundColor: p[700] }} />
        <span className="h-7 w-5 rounded-full bg-white/80" />
      </div>
    )
  }
  if (style === 'mobile-app') {
    return (
      <div className="flex h-full w-full items-end justify-center gap-2 px-3 pt-3">
        <div className="flex h-16 w-12 flex-col gap-1.5 rounded-t-[10px] bg-white/90 p-1.5">
          <span className="h-2 w-6 rounded-full" style={{ backgroundColor: p[500] }} />
          <span className="h-4 w-full rounded-[4px]" style={{ backgroundColor: p[100] }} />
          <span className="h-2 w-8 rounded-full bg-[#E8EBF0]" />
        </div>
        <div className="flex h-12 w-10 flex-col gap-1 rounded-t-[10px] bg-white/70 p-1.5">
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
          className="font-glaze-display text-[32px] leading-none font-extrabold tracking-[-0.04em]"
          style={{ color: p[700] }}
        >
          Aa
        </span>
        <div className="flex flex-col gap-1">
          <span className="h-2 w-12 rounded-full" style={{ backgroundColor: p[500] }} />
          <span className="h-1.5 w-9 rounded-full bg-white/85" />
          <span className="h-1.5 w-11 rounded-full bg-white/60" />
        </div>
      </div>
    )
  }
  return (
    <div className="grid h-full w-full grid-cols-3 gap-1.5 p-3">
      <span className="col-span-2 rounded-[8px] bg-white/85" />
      <span className="rounded-[8px]" style={{ backgroundColor: p[300] }} />
      <span className="rounded-[8px]" style={{ backgroundColor: p[500] }} />
      <span className="col-span-2 rounded-[8px] bg-white/65" />
    </div>
  )
}

export function SocialDesignShowcaseCard({
  platform = 'figma',
  author,
  handle,
  summary,
  shots,
  onFollowChange,
  onShotClick,
  tone = 'white',
}: SocialDesignShowcaseCardProps) {
  const [following, setFollowing] = React.useState(false)
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({})
  const [savedIds, setSavedIds] = React.useState<Record<string, boolean>>({})
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)

  const softSurface = theme.dark
    ? 'rgba(255,255,255,0.1)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.72)'

  const toggleFollow = () => {
    const next = !following
    setFollowing(next)
    onFollowChange?.(next)
  }

  return (
    <Tile size="l" tone={tone} className="justify-between gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SocialPlatformBadge platform={platform} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-glaze-display text-[17px] font-extrabold">
                {author} · {preset.label}
              </span>
            </div>
            <div className="truncate text-[12px]" style={{ color: theme.soft }}>
              <span className="font-glaze-mono">{handle}</span> · {summary}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleFollow}
          aria-pressed={following}
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[12px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: following ? softSurface : theme.dark ? '#FFFFFF' : theme.ink,
            color: following ? theme.ink : theme.dark ? '#1B1F27' : '#FFFFFF',
          }}
        >
          {following ? <Check size={13} weight="bold" /> : <Plus size={13} weight="bold" />}
          <span>{following ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
        </button>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-3">
        {shots.slice(0, 4).map((shot) => {
          const palette = HUE_PALETTES[shot.hue]
          const isLiked = Boolean(likedIds[shot.id])
          const isSaved = Boolean(savedIds[shot.id])
          const likeCount = shot.likes + (isLiked ? 1 : 0)

          return (
            <div
              key={shot.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-overlay"
              style={{ backgroundColor: softSurface }}
            >
              <button
                type="button"
                onClick={() => {
                  onShotClick?.(shot)
                  if (shot.href) window.open(shot.href, '_blank', 'noopener,noreferrer')
                }}
                className="relative h-24 w-full cursor-pointer overflow-hidden border-0 p-0 text-left glaze-focus"
                style={{
                  background: shot.imageSrc
                    ? undefined
                    : `linear-gradient(135deg, ${palette[100]} 0%, ${palette[50]} 100%)`,
                }}
              >
                {shot.imageSrc ? (
                  <img src={shot.imageSrc} alt={shot.title} className="h-full w-full object-cover" />
                ) : (
                  <ShotPreviewArt style={shot.artStyle} hue={shot.hue} />
                )}

                {shot.tag && (
                  <span
                    className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.88)',
                      color: palette[900],
                    }}
                  >
                    {shot.tag}
                  </span>
                )}
                <span
                  className="absolute top-2 right-2 inline-flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  style={{ backgroundColor: 'rgba(27,31,39,0.75)', color: '#FFFFFF' }}
                >
                  <ArrowUpRight size={12} weight="bold" />
                </span>
              </button>

              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="truncate text-[12px] font-bold" style={{ color: theme.ink }}>
                  {shot.title}
                </span>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLikedIds((prev) => ({ ...prev, [shot.id]: !prev[shot.id] }))}
                    aria-pressed={isLiked}
                    aria-label="点赞作品"
                    className="inline-flex cursor-pointer items-center gap-0.5 border-0 bg-transparent p-0 font-glaze-mono text-[10.5px] font-semibold"
                    style={{ color: isLiked ? HUE_PALETTES.rose[500] : theme.soft }}
                  >
                    <Heart size={12} weight={isLiked ? 'fill' : 'bold'} />
                    <span className="tabular-nums">{likeCount}</span>
                  </button>

                  {shot.views && (
                    <span
                      className="hidden items-center gap-0.5 font-glaze-mono text-[10.5px] sm:inline-flex"
                      style={{ color: theme.soft }}
                    >
                      <Eye size={11} weight="bold" />
                      <span>{shot.views}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSavedIds((prev) => ({ ...prev, [shot.id]: !prev[shot.id] }))}
                    aria-pressed={isSaved}
                    aria-label="收藏作品"
                    className="inline-flex cursor-pointer items-center border-0 bg-transparent p-0"
                    style={{ color: isSaved ? HUE_PALETTES.peach[500] : theme.soft }}
                  >
                    <BookmarkSimple size={12} weight={isSaved ? 'fill' : 'bold'} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
