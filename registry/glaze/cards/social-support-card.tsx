import * as React from 'react'
import { cn } from 'cn'
import { Check, Heart } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialSupportCardProps extends CardTileProps {
  /** Platform preset (default coffee; also patreon / github / wechat and more) */
  platform?: SocialPlatformId
  /** Title, e.g. Buy me a pour-over coffee */
  title?: string
  /** Secondary text */
  subtitle?: string
  /** Optional support tiers (e.g. ['1 cup', '3 cups', '5 cups'] or ['¥18', '¥50', '¥99']) */
  tiers?: string[]
  /** Initial total supporters */
  supporters?: number
  /** Monthly goal progress percentage (0–100) */
  goalPercent?: number
  /** Recent supporter avatars */
  recentSupporters?: { label: string; hue: Hue; src?: string }[]
  /** Called when the button is submitted */
  onSupport?: (tier: string) => void
  /** Card tone */
  tone?: TileTone
}

const DEFAULT_SUPPORTERS: { label: string; hue: Hue; src?: string }[] = [
  { label: '苏', hue: 'rose' },
  { label: '陆', hue: 'sky' },
  { label: '沈', hue: 'mint' },
]

export function SocialSupportCard({
  platform = 'coffee',
  title = '请我喝杯咖啡',
  subtitle,
  tiers = ['1 杯', '3 杯', '5 杯'],
  supporters = 186,
  goalPercent = 76,
  recentSupporters = DEFAULT_SUPPORTERS,
  onSupport,
  tone = 'peach',
  size = 's',
  className,
  ...props
}: SocialSupportCardProps) {
  const [selected, setSelected] = React.useState(tiers[0] ?? '1 杯')
  const [done, setDone] = React.useState(false)
  const [count, setCount] = React.useState(supporters)
  const theme = TILE_THEMES[tone]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleSupport = () => {
    setDone(true)
    setCount((c) => c + 1)
    onSupport?.(selected)
    window.setTimeout(() => setDone(false), 1800)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2.5', className)} data-slot="social-support-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" />
        <div className="flex items-center gap-1.5">
          <AvatarGroup>
            {recentSupporters.slice(0, 3).map((m, idx) => (
              <Avatar key={idx} hue={m.hue} size="xs">
                {m.src && <AvatarImage src={m.src} alt={m.label} />}
                <AvatarFallback>{m.label}</AvatarFallback>
              </Avatar>
            ))}
            {recentSupporters.length > 3 && (
              <AvatarGroupCount size="xs" style={{ backgroundColor: chipBg, color: theme.ink }}>
                +{recentSupporters.length - 3}
              </AvatarGroupCount>
            )}
          </AvatarGroup>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold"
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            <Heart size={14} weight="fill" style={{ color: HUE_PALETTES.rose[500] }} />
            <span className="tabular-nums">{count}</span>
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate font-glaze-display text-[17px] leading-snug font-semibold">
          {title}
        </span>
        {subtitle && (
          <span className="truncate text-[12px]" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
        <Progress
          value={Math.min(100, goalPercent + (count - supporters) * 2)}
          hue="peach"
          className={theme.dark ? '**:data-[slot=progress-indicator]:bg-glaze-n0' : undefined}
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
                className="h-7 cursor-pointer rounded-full px-2 text-[12px] font-semibold transition-colors glaze-focus"
                style={{
                  backgroundColor: active ? (theme.ink) : chipBg,
                  color: active ? (theme.onInk) : theme.ink,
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
          className={`inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: theme.ink,
            color: theme.onInk,
          }}
        >
          {done ? <Check size={14} weight="bold" /> : null}
          <span>{done ? '感谢' : '支持'}</span>
        </button>
      </div>
    </Tile>
  )
}
