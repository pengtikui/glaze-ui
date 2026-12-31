import * as React from 'react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface FeatureFlagCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Key used in code */
  flagKey: string
  /** What the flag controls */
  description: string
  /** Environment tag */
  environment?: string
  /** Whether the flag is on at first */
  defaultEnabled?: boolean
  /** Share of users that get the feature, 0–100 */
  defaultRollout?: number
  /** Groups that always get it */
  segments?: string[]
  /** Called when the switch is toggled or the rollout slider is released */
  onChange?: (state: { enabled: boolean; rollout: number }) => void
}

export function FeatureFlagCard({
  flagKey,
  description,
  environment,
  defaultEnabled = true,
  defaultRollout = 100,
  segments = [],
  onChange,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: FeatureFlagCardProps) {
  const [enabled, setEnabled] = React.useState(defaultEnabled)
  const [rollout, setRollout] = React.useState(defaultRollout)

  return (
    <Tile size={size} tone={tone} data-slot="feature-flag-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="flex items-center gap-2">
            <code className="truncate font-glaze-mono text-base font-semibold">{flagKey}</code>
            {environment && (
              <HueTag tone="neutral" size="xs">
                {environment}
              </HueTag>
            )}
          </span>
          <span className="truncate text-sm text-(--tile-soft)">{description}</span>
        </div>
        <Switch
          checked={enabled}
          aria-label={flagKey}
          onCheckedChange={(next) => {
            setEnabled(next)
            onChange?.({ enabled: next, rollout })
          }}
        />
      </div>

      <div className="flex items-center gap-4">
        <Slider
          className="flex-1"
          aria-label="放量比例"
          value={rollout}
          disabled={!enabled}
          onValueChange={(next) => setRollout(next as number)}
          onValueCommitted={(next) => onChange?.({ enabled, rollout: next as number })}
        />
        <span className={cn('w-14 text-end text-2xl font-semibold tracking-tight', !enabled && 'text-(--tile-soft)')}>
          {enabled ? rollout : 0}%
        </span>
      </div>

      {segments.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-(--tile-soft)">
          <span>始终开启</span>
          {segments.map((s) => (
            <HueTag key={s} size="xs">
              {s}
            </HueTag>
          ))}
        </div>
      )}
    </Tile>
  )
}
