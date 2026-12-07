import { Trophy } from '@phosphor-icons/react'
import { IconTile } from '@/components/ui/icon-tile'
import { Tile } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialMilestoneItem {
  id: string
  platform: SocialPlatformId
  title: string
  metric: string
  date: string
  hue?: Hue
  href?: string
}

export interface SocialMilestoneFeedCardProps {
  /** 卡片标题 */
  title?: string
  /** 副标题或年度统计，如 2026 创作成就 */
  summary?: string
  /** 跨平台涨粉与爆款里程碑列表（建议 4–5 条） */
  milestones: SocialMilestoneItem[]
  /** 点击某条里程碑回调 */
  onSelect?: (item: SocialMilestoneItem) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialMilestoneFeedCard({
  title = '里程碑',
  summary,
  milestones,
  onSelect,
  tone = 'white',
}: SocialMilestoneFeedCardProps) {
  const theme = TILE_THEMES[tone]

  const itemBg = theme.dark
    ? 'rgba(255,255,255,0.09)'
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  return (
    <Tile size="t" tone={tone} className="justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <IconTile hue={theme.dark ? 'dark-glass' : 'lemon'} size="sm" radius="icon">
            <Trophy size={15} weight="fill" />
          </IconTile>
          <span className="truncate font-glaze-display text-[17px] font-extrabold">{title}</span>
        </div>
        {summary && (
          <span className="shrink-0 text-[11.5px] font-semibold" style={{ color: theme.soft }}>
            {summary}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2.5">
        {milestones.slice(0, 5).map((item) => {
          const preset = getSocialPlatform(item.platform)
          const hue = item.hue ?? preset.hue
          const palette = HUE_PALETTES[hue]

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect?.(item)
                if (item.href) {
                  window.open(item.href, '_blank', 'noopener,noreferrer')
                }
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-inner px-3 py-2.5 text-left transition-colors hover:brightness-[0.97] glaze-focus"
              style={{ backgroundColor: itemBg }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <SocialPlatformBadge platform={item.platform} size="xs" />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold" style={{ color: theme.ink }}>
                    {item.title}
                  </div>
                  <div className="truncate font-glaze-mono text-[10.5px]" style={{ color: theme.soft }}>
                    {preset.label} · {item.date}
                  </div>
                </div>
              </div>

              <span
                className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[11px] font-bold whitespace-nowrap"
                style={{
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.16)' : palette[100],
                  color: theme.dark ? '#FFFFFF' : palette[700],
                }}
              >
                {item.metric}
              </span>
            </button>
          )
        })}
      </div>
    </Tile>
  )
}
