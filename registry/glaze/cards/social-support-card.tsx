import * as React from 'react'
import { Check, Heart } from '@phosphor-icons/react'
import { AvatarGroup, type AvatarGroupItem } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { HUE_PALETTES, TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SocialSupportCardProps {
  /** 平台预设（默认 coffee，也支持 patreon / github / wechat 等） */
  platform?: SocialPlatformId
  /** 标题，如 请我喝杯手冲咖啡 */
  title?: string
  /** 副说明 */
  subtitle?: string
  /** 可选支持档位（如 ['1 杯', '3 杯', '5 杯'] 或 ['¥18', '¥50', '¥99']） */
  tiers?: string[]
  /** 初始累计支持人数 */
  supporters?: number
  /** 本月目标达成百分比（0–100） */
  goalPercent?: number
  /** 最近支持者头像组 */
  recentSupporters?: AvatarGroupItem[]
  /** 按钮提交回调 */
  onSupport?: (tier: string) => void
  /** 卡片色调 */
  tone?: TileTone
}

const DEFAULT_SUPPORTERS: AvatarGroupItem[] = [
  { label: '苏', hue: 'rose' },
  { label: '陆', hue: 'sky' },
  { label: '沈', hue: 'mint' },
]

export function SocialSupportCard({
  platform = 'coffee',
  title = '请我喝杯咖啡',
  subtitle = '支持持续开源与内容创作',
  tiers = ['1 杯', '3 杯', '5 杯'],
  supporters = 186,
  goalPercent = 76,
  recentSupporters = DEFAULT_SUPPORTERS,
  onSupport,
  tone = 'peach',
}: SocialSupportCardProps) {
  const [selected, setSelected] = React.useState(tiers[0] ?? '1 杯')
  const [done, setDone] = React.useState(false)
  const [count, setCount] = React.useState(supporters)
  const theme = TILE_THEMES[tone]

  const chipBg = theme.dark
    ? 'rgba(255,255,255,0.14)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.72)'

  const handleSupport = () => {
    setDone(true)
    setCount((c) => c + 1)
    onSupport?.(selected)
    window.setTimeout(() => setDone(false), 1800)
  }

  return (
    <Tile size="s" tone={tone} className="justify-between gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" />
        <div className="flex items-center gap-1.5">
          <AvatarGroup
            items={recentSupporters}
            max={3}
            size="xs"
            ringColor={theme.bg}
            overflowBg={chipBg}
            overflowFg={theme.ink}
          />
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-glaze-mono text-[10.5px] font-bold"
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            <Heart size={10} weight="fill" style={{ color: HUE_PALETTES.rose[500] }} />
            <span className="tabular-nums">{count}</span>
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate font-glaze-display text-[17px] leading-snug font-extrabold">
          {title}
        </span>
        <span className="truncate text-[11.5px]" style={{ color: theme.soft }}>
          {subtitle}
        </span>
        <Progress
          value={Math.min(100, goalPercent + (count - supporters) * 2)}
          barColor={theme.dark ? '#FFFFFF' : HUE_PALETTES.peach[500]}
          trackColor={theme.track}
        />
      </div>

      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1">
          {tiers.slice(0, 3).map((tier) => {
            const active = selected === tier
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setSelected(tier)}
                className="h-7 cursor-pointer rounded-full px-2 text-[11px] font-semibold transition-colors glaze-focus"
                style={{
                  backgroundColor: active ? (theme.dark ? '#FFFFFF' : theme.ink) : chipBg,
                  color: active ? (theme.dark ? '#1B1F27' : '#FFFFFF') : theme.ink,
                }}
              >
                {tier}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={handleSupport}
          className={`inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-[11.5px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: theme.dark ? '#FFFFFF' : theme.ink,
            color: theme.dark ? '#1B1F27' : '#FFFFFF',
          }}
        >
          {done ? <Check size={12} weight="bold" /> : null}
          <span>{done ? '感谢' : '支持'}</span>
        </button>
      </div>
    </Tile>
  )
}
