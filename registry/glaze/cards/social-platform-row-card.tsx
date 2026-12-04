import { Tile } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { SEMANTIC_TOKENS, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialPlatformRowItem {
  id: string
  platform: SocialPlatformId
  label?: string
  followers: string
  delta?: string
  hue?: Hue
  href?: string
}

export interface SocialPlatformRowCardProps {
  /** 卡片标题，如 全平台粉丝矩阵 */
  title?: string
  /** 全网总粉丝数，如 286.4K */
  totalFollowers: string
  /** 总增速标签，如 +6.8% */
  totalDelta?: string
  /** 总增速语义状态 */
  deltaStatus?: Status
  /** 3–4 个核心社交平台条目 */
  platforms: SocialPlatformRowItem[]
  /** 点击平台条目回调 */
  onPlatformClick?: (item: SocialPlatformRowItem) => void
  /** 卡片色调 */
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
}: SocialPlatformRowCardProps) {
  const theme = TILE_THEMES[tone]
  const sem = SEMANTIC_TOKENS[deltaStatus]
  const items = platforms.slice(0, 4)

  const cellBg = theme.dark
    ? 'rgba(255,255,255,0.1)'
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  return (
    <Tile size="w" tone={tone} className="justify-between gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-[14px] font-bold" style={{ color: theme.soft }}>
            {title}
          </span>
          <span className="font-glaze-display text-[26px] leading-none font-extrabold tracking-[-0.03em] tabular-nums">
            {totalFollowers}
          </span>
        </div>

        {totalDelta && (
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[11px] font-bold whitespace-nowrap"
            style={{
              backgroundColor: theme.dark ? 'rgba(255,255,255,0.16)' : sem.pillBg,
              color: theme.dark ? '#FFFFFF' : sem.ink,
            }}
          >
            {totalDelta}
          </span>
        )}
      </div>

      <div
        className="grid gap-2.5"
        style={{ gridTemplateColumns: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))` }}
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
              className="group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-inner p-3 text-left transition-colors hover:brightness-[0.97] glaze-focus"
              style={{ backgroundColor: cellBg }}
            >
              <div className="flex items-center justify-between gap-1.5">
                <SocialPlatformBadge platform={item.platform} size="sm" />
                {item.delta && (
                  <span
                    className="truncate font-glaze-mono text-[10px] font-bold"
                    style={{ color: theme.dark ? 'rgba(255,255,255,0.78)' : SEMANTIC_TOKENS.normal.ink }}
                  >
                    {item.delta}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div
                  className="truncate font-glaze-display text-[17px] leading-tight font-extrabold tabular-nums"
                  style={{ color: theme.ink }}
                >
                  {item.followers}
                </div>
                <div className="truncate text-[11px] font-medium" style={{ color: theme.soft }}>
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
