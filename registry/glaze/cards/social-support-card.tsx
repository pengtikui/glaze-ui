import * as React from 'react'
import { cn } from 'cn'
import { CheckIcon, HeartIcon } from '@phosphor-icons/react'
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
  /** Support tiers to pick from, the first three are shown (e.g. ['1 cup', '3 cups', '5 cups'] or ['¥18', '¥50', '¥99']) */
  tiers: string[]
  /** Initial total supporters; omit to hide the count */
  supporters?: number
  /** Monthly goal progress percentage (0–100); omit to hide the bar */
  goalPercent?: number
  /** Recent supporter avatars; omit to hide them */
  recentSupporters?: { label: string; hue: Hue; src?: string }[]
  /** Called when the button is submitted */
  onSupport?: (tier: string) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialSupportCard({
  platform = 'coffee',
  title = '请我喝杯咖啡',
  subtitle,
  tiers,
  supporters,
  goalPercent,
  recentSupporters = [],
  onSupport,
  tone = 'peach',
  size = 's',
  className,
  ...props
}: SocialSupportCardProps) {
  const [selected, setSelected] = React.useState(tiers[0] ?? '')
  const [done, setDone] = React.useState(false)
  // Supports sent from this card, added on top of `supporters` and the goal progress
  const [added, setAdded] = React.useState(0)
  const theme = TILE_THEMES[tone]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleSupport = () => {
    setDone(true)
    setAdded((n) => n + 1)
    onSupport?.(selected)
    window.setTimeout(() => setDone(false), 1800)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2.5', className)} data-slot="social-support-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" />
        <div className="flex items-center gap-1.5">
          {recentSupporters.length > 0 && (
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
          )}
          {supporters !== undefined && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              <HeartIcon size={14} weight="fill" style={{ color: HUE_PALETTES.rose[500] }} />
              <span className="tabular-nums">{supporters + added}</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate font-glaze-display text-base leading-snug font-semibold">
          {title}
        </span>
        {subtitle && (
          <span className="truncate text-xs" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
        {goalPercent !== undefined && (
          <Progress
            aria-label={title}
            value={Math.min(100, goalPercent + added * 2)}
            hue="peach"
            className={theme.dark ? '**:data-[slot=progress-indicator]:bg-glaze-n0' : undefined}
          />
        )}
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
                className="glaze-hit-area h-7 cursor-pointer rounded-full px-2 text-xs font-medium transition-colors glaze-focus"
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
          className={`glaze-hit-area inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: theme.ink,
            color: theme.onInk,
          }}
        >
          {done ? <CheckIcon size={14} weight="bold" /> : null}
          <span>{done ? '感谢' : '支持'}</span>
        </button>
      </div>
    </Tile>
  )
}
