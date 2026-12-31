import * as React from 'react'
import { cn } from 'cn'
import { CheckIcon, FireIcon, GitCommitIcon, PlusIcon, StarIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface GithubLanguageStat {
  name: string
  percent: number
  hue: Hue
}

export interface SocialGithubContribCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** GitHub user or organization name, e.g. pengtikui */
  username: string
  /** Subtitle or repository name */
  subtitle?: string
  /** Total commits this year, e.g. 1,428 */
  totalCommits: string
  /** Commit streak text, e.g. 42 days; omit to hide it */
  streak?: string
  /** Total stars; omit to hide the pill */
  stars?: string
  /** Contribution levels 0–4, one array of 7 days per week, oldest week first: the last 18 weeks are drawn, up to 52 in `f` */
  weeks: number[][]
  /** Top language share bar; omit to hide it */
  languages?: GithubLanguageStat[]
  /** GitHub profile link */
  href?: string
  /** Called when Follow is toggled */
  onFollowChange?: (following: boolean) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialGithubContribCard({
  username,
  subtitle,
  totalCommits,
  streak,
  stars,
  weeks,
  languages = [],
  href,
  onFollowChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialGithubContribCardProps) {
  const [following, setFollowing] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const levelColors = theme.dark
    ? [
        alpha(theme.ink, 8),
        alpha(HUE_PALETTES.mint[300], 28),
        alpha(HUE_PALETTES.mint[300], 52),
        HUE_PALETTES.mint[300],
        HUE_PALETTES.mint[500],
      ]
    : [
        theme.id === 'white' ? 'var(--glaze-n150)' : glass(0.55),
        HUE_PALETTES.mint[100],
        HUE_PALETTES.mint[300],
        HUE_PALETTES.mint[500],
        HUE_PALETTES.mint[700],
      ]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleFollow = () => {
    const next = !following
    setFollowing(next)
    onFollowChange?.(next)
  }

  const shown = weeks.slice(size === 'f' ? -52 : -18)

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3.5', size === 'f' && '@container', className)} data-slot="social-github-contrib-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform="github" size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <a
                href={href ?? `https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate font-glaze-mono text-sm font-semibold no-underline hover:underline"
                style={{ color: theme.ink }}
              >
                github.com/{username}
              </a>
            </div>
            {subtitle && (
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {stars && (
            <span
              className="hidden items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              <StarIcon size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
              <span>{stars}</span>
            </span>
          )}

          <button
            type="button"
            onClick={handleFollow}
            aria-pressed={following}
            className={`glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? chipBg : theme.ink,
              color: following ? theme.ink : theme.onInk,
            }}
          >
            {following ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
            <span>{following ? 'Following' : 'Follow'}</span>
          </button>
        </div>
      </div>

      {/* One column per week; in `f` the earlier weeks appear as the card gets wider */}
      <div
        className={cn('grid grid-flow-col grid-rows-7 gap-1', size === 'f' && 'auto-cols-[minmax(0,1.5rem)]')}
        aria-label="GitHub 贡献热力图"
      >
        {shown.map((col, wIdx) =>
          col.map((lvl, dIdx) => (
            <span
              key={`${wIdx}-${dIdx}`}
              className={cn(
                'aspect-square w-full rounded-[3px]',
                wIdx < shown.length - 34 ? 'hidden @3xl:block' : wIdx < shown.length - 18 && 'hidden @lg:block',
              )}
              style={{ backgroundColor: levelColors[Math.min(Math.max(lvl, 0), 4)] }}
              title={`活跃度等级 ${lvl}`}
            />
          )),
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1" style={{ color: theme.ink }}>
            <GitCommitIcon size={14} weight="bold" style={{ color: HUE_PALETTES.mint[500] }} />
            <span>{totalCommits} 次提交</span>
          </span>
          {streak && (
            <span className="inline-flex items-center gap-1" style={{ color: theme.soft }}>
              <FireIcon size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
              <span>{streak}</span>
            </span>
          )}
        </div>

        {languages.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex h-2 w-20 overflow-hidden rounded-full">
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  style={{
                    width: `${lang.percent}%`,
                    backgroundColor: HUE_PALETTES[lang.hue][500],
                  }}
                />
              ))}
            </div>
            <span className="font-glaze-mono text-xs font-medium" style={{ color: theme.soft }}>
              {languages[0].name} {languages[0].percent}%
            </span>
          </div>
        )}
      </div>
    </Tile>
  )
}
