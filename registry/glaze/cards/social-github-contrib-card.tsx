import * as React from 'react'
import { Check, Fire, GitCommit, Plus, Star } from '@phosphor-icons/react'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge } from '@/lib/social'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface GithubLanguageStat {
  name: string
  percent: number
  hue: Hue
}

export interface SocialGithubContribCardProps {
  /** GitHub 用户名或组织名，如 pengtikui */
  username: string
  /** 副标题或仓库名 */
  subtitle?: string
  /** 年度提交总数，如 1,428 */
  totalCommits: string
  /** 连续提交天数，如 42 天 */
  streak?: string
  /** 累计 Stars 数 */
  stars?: string
  /** 18 列 × 7 行贡献等级矩阵（0–4），不传时根据用户名生成真实感提交矩阵 */
  weeks?: number[][]
  /** 主力编程语言占比条 */
  languages?: GithubLanguageStat[]
  /** GitHub 主页链接 */
  href?: string
  /** Follow 切换回调 */
  onFollowChange?: (following: boolean) => void
  /** 卡片色调 */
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
  subtitle = 'Open Source Maintainer',
  totalCommits,
  streak = '42 天连续',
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
}: SocialGithubContribCardProps) {
  const [following, setFollowing] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const grid = React.useMemo(() => weeks ?? generateContribWeeks(username), [weeks, username])

  const levelColors = theme.dark
    ? [
        'rgba(255,255,255,0.08)',
        'rgba(178,222,159,0.28)',
        'rgba(178,222,159,0.52)',
        HUE_PALETTES.mint[300],
        HUE_PALETTES.mint[500],
      ]
    : [
        theme.bg === '#FFFFFF' ? '#EEF0F3' : 'rgba(255,255,255,0.55)',
        HUE_PALETTES.mint[100],
        HUE_PALETTES.mint[300],
        HUE_PALETTES.mint[500],
        HUE_PALETTES.mint[700],
      ]

  const chipBg = theme.dark
    ? 'rgba(255,255,255,0.14)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.72)'

  const handleFollow = () => {
    const next = !following
    setFollowing(next)
    onFollowChange?.(next)
  }

  return (
    <Tile size="w" tone={tone} className="justify-between gap-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform="github" size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <a
                href={href ?? `https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate font-glaze-mono text-[14px] font-extrabold no-underline hover:underline"
                style={{ color: theme.ink }}
              >
                github.com/{username}
              </a>
            </div>
            <div className="truncate text-[11.5px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className="hidden items-center gap-1 rounded-full px-2.5 py-1 font-glaze-mono text-[11px] font-bold sm:inline-flex"
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            <Star size={12} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
            <span>{stars}</span>
          </span>

          <button
            type="button"
            onClick={handleFollow}
            aria-pressed={following}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-[11.5px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? chipBg : theme.dark ? '#FFFFFF' : '#1B1F27',
              color: following ? theme.ink : theme.dark ? '#1B1F27' : '#FFFFFF',
            }}
          >
            {following ? <Check size={12} weight="bold" /> : <Plus size={12} weight="bold" />}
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
        <div className="flex items-center gap-3 font-glaze-mono text-[11.5px] font-semibold">
          <span className="inline-flex items-center gap-1" style={{ color: theme.ink }}>
            <GitCommit size={14} weight="bold" style={{ color: HUE_PALETTES.mint[500] }} />
            <span>{totalCommits} commits</span>
          </span>
          {streak && (
            <span className="inline-flex items-center gap-1" style={{ color: theme.soft }}>
              <Fire size={13} weight="fill" style={{ color: HUE_PALETTES.peach[500] }} />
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
            <span className="font-glaze-mono text-[10.5px] font-semibold" style={{ color: theme.soft }}>
              {languages[0].name} {languages[0].percent}%
            </span>
          </div>
        )}
      </div>
    </Tile>
  )
}
