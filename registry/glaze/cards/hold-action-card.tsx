import { CheckIcon, ShieldCheckIcon, WarningOctagonIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HoldButton, type HoldButtonVariant } from '@/components/ui/hold-button'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, glass, type Hue } from '@/lib/tokens'

export interface HoldActionCardProps extends CardTileProps {
  /** Action title */
  title: string
  /** Impact of the action */
  description: string
  /** Default hold button text */
  actionLabel: string
  /** Text shown while holding */
  holdingLabel?: string
  /** Text shown after it fires */
  confirmedLabel?: string
  /** Hold duration to trigger (ms) */
  duration?: number
  /** Hold button variant */
  variant?: HoldButtonVariant
  /** Hue of the top icon */
  hue?: Hue
  /** Called when the hold completes */
  onConfirm?: () => void
}

const DEFAULT_HUE: Record<HoldButtonVariant, Hue> = {
  danger: 'coral',
  secondary: 'periwinkle',
  primary: 'sky',
}

export function HoldActionCard({
  title,
  description,
  actionLabel,
  holdingLabel,
  confirmedLabel,
  duration = 1200,
  variant = 'danger',
  hue,
  onConfirm,
  size = 's',
  tone = 'white',
  className,
  ...props
}: HoldActionCardProps) {
  const theme = TILE_THEMES[tone]
  const resolvedHue = hue ?? DEFAULT_HUE[variant]
  const seconds = (duration / 1000).toFixed(1).replace(/\.0$/, '')

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="hold-action-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <ItemIcon hue={resolvedHue} size="sm" className="rounded-icon">
            {variant === 'danger' ? (
              <WarningOctagonIcon weight="duotone" />
            ) : (
              <ShieldCheckIcon weight="duotone" />
            )}
          </ItemIcon>
          <span
            className="font-glaze-mono text-xs font-medium tabular-nums"
            style={{ color: theme.soft }}
          >
            长按 {seconds}s
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-glaze-display text-base leading-snug font-semibold">
            {title}
          </span>
          <span className="text-sm leading-relaxed" style={{ color: theme.soft }}>
            {description}
          </span>
        </div>
      </div>

      <HoldButton
        variant={variant}
        duration={duration}
        onConfirm={onConfirm}
        className="w-full"
        style={!theme.dark && theme.id !== 'white' ? { backgroundColor: glass(0.72) } : undefined}
      >
        {(status) => {
          if (status === 'idle') return actionLabel
          if (status === 'holding') return holdingLabel
          return confirmedLabel ? (
            <>
              <CheckIcon size={15} weight="bold" />
              <span>{confirmedLabel}</span>
            </>
          ) : undefined
        }}
      </HoldButton>
    </Tile>
  )
}
