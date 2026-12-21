import * as React from 'react'
import { cn } from 'cn'
import { Check, Fire, GitCommit, Plus, Star } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface GithubLanguageStat {
  name: string
  percent: number
  hue: Hue
}

export interface SocialGithubContribCardProps extends CardTileProps {
  /** GitHub user or organization name, e.g. pengtikui */
  username: string
  /** Subtitle or repository name */
  subtitle?: string
  /** Total commits this year, e.g. 1,428 */
  totalCommits: string
  /** Commit streak in days, e.g. 42 days */
  streak?: string
  /** Total stars */
  stars?: string
  /** 18 × 7 contribution level matrix (0–4); generated from the username when not passed */
  weeks?: number[][]
  /** Top language share bar */
  languages?: GithubLanguageStat[]
  /** GitHub profile link */
  href?: string
  /** Called when Follow is toggled */
  onFollowChange?: (following: boolean) => void
  /** Card tone */
  tone?: TileTone
}

function generateContribWeeks(seed: string, cols = 18): number[][] {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const result: number[][] = []
  for (let w = 0; w < cols; w++) {
    const col: number[] = []
    for (let d = 0; d < 7; d++) {
      h = Math.imul(h ^ (w * 29 + d * 13 + 7), 16777619)
      const r = (h >>> 0) % 100
      // Simulate weekday bursts and occasional quiet weekends
      const weekendBias = d === 0 || d === 6 ? 18 : 0
      if (r < 24 + weekendBias) col.push(0)
      else if (r < 54 + weekendBias / 2) col.push(1)
      else if (r < 78) col.push(2)
      else if (r < 92) col.push(3)
      else col.push(4)
    }
    result.push(col)
  }
  return result
}

export function SocialGithubContribCard({
  username,
  subtitle,
  totalCommits,
  streak = '连续 42 天',
  stars = '4.6K',
  weeks,
  languages = [
    { name: 'TypeScript', percent: 68, hue: 'sky' },
    { name: 'CSS', percent: 20, hue: 'lilac' },
    { name: 'Rust', percent: 12, hue: 'peach' },
  ],
  href,
  onFollowChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialGithubContribCardProps) {
  const [following, setFollowing] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const grid = React.useMemo(() => weeks ?? generateContribWeeks(username), [weeks, username])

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

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3.5', className)} data-slot="social-github-contrib-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform="github" size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <a
                href={href ?? `https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate font-glaze-mono text-[14px] font-semibold no-underline hover:underline"
                style={{ color: theme.ink }}
              >
                github.com/{username}
              </a>
            </div>
            {subtitle && (
              <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className="hidden items-center gap-1 rounded-full px-2.5 py-1 font-glaze-mono text-[12px] font-semibold sm:inline-flex"
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            <Star size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
            <span>{stars}</span>
          </span>

          <button
            type="button"
            onClick={handleFollow}
            aria-pressed={following}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? chipBg : theme.ink,
              color: following ? theme.ink : theme.onInk,
            }}
          >
            {following ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
            <span>{following ? 'Following' : 'Follow'}</span>
          </button>
        </div>
      </div>

      {/* Contribution 7×18 heatmap */}
      <div className="grid grid-flow-col grid-rows-7 gap-1" aria-label="GitHub 贡献热力图">
        {grid.map((col, wIdx) =>
          col.map((lvl, dIdx) => (
            <span
              key={`${wIdx}-${dIdx}`}
              className="aspect-square w-full rounded-[3px]"
              style={{ backgroundColor: levelColors[Math.min(Math.max(lvl, 0), 4)] }}
              title={`活跃度等级 ${lvl}`}
            />
          )),
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-glaze-mono text-[12px] font-semibold">
          <span className="inline-flex items-center gap-1" style={{ color: theme.ink }}>
            <GitCommit size={14} weight="bold" style={{ color: HUE_PALETTES.mint[500] }} />
            <span>{totalCommits} 次提交</span>
          </span>
          {streak && (
            <span className="inline-flex items-center gap-1" style={{ color: theme.soft }}>
              <Fire size={14} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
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
            <span className="font-glaze-mono text-[12px] font-semibold" style={{ color: theme.soft }}>
              {languages[0].name} {languages[0].percent}%
            </span>
          </div>
        )}
      </div>
    </Tile>
  )
}
