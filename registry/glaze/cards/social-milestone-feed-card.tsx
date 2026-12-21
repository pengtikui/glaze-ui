import { Trophy } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialMilestoneItem {
  id: string
  platform: SocialPlatformId
  title: string
  metric: string
  date: string
  hue?: Hue
  href?: string
}

export interface SocialMilestoneFeedCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Subtitle or yearly stats, e.g. 2026 creator milestones */
  summary?: string
  /** Cross-platform follower and viral post milestones (4–5 recommended) */
  milestones: SocialMilestoneItem[]
  /** Called when a milestone is clicked */
  onSelect?: (item: SocialMilestoneItem) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialMilestoneFeedCard({
  title = '里程碑',
  summary,
  milestones,
  onSelect,
  tone = 'white',
  size = 't',
  className,
  ...props
}: SocialMilestoneFeedCardProps) {
  const theme = TILE_THEMES[tone]

  const itemBg = theme.dark
    ? alpha(theme.ink, 9)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="social-milestone-feed-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <ItemIcon hue="lemon" size="sm" className="rounded-icon">
            <Trophy size={15} weight="fill" />
          </ItemIcon>
          <span className="truncate font-glaze-display text-[17px] font-semibold">{title}</span>
        </div>
        {summary && (
          <span className="shrink-0 text-[12px] font-semibold" style={{ color: theme.soft }}>
            {summary}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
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
                  <div className="truncate text-[14px] font-bold" style={{ color: theme.ink }}>
                    {item.title}
                  </div>
                  <div className="truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
                    {preset.label} · {item.date}
                  </div>
                </div>
              </div>

              <span
                className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 16) : palette[100],
                  color: theme.dark ? theme.ink : palette[700],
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
