import * as React from 'react'
import { cn } from 'cn'
import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { alpha, TILE_THEMES, glass } from '@/lib/tokens'

export interface TemperatureCardProps extends CardTileProps<'s'> {
  /** Room or device name */
  room: string
  /** Target temperature (controlled) */
  value?: number
  /** Default target temperature */
  defaultValue?: number
  /** Minimum temperature */
  min?: number
  /** Maximum temperature */
  max?: number
  /** Called when the temperature changes */
  onValueChange?: (temp: number) => void
  /** Mode text, e.g. cooling, heating; omit to hide it */
  mode?: string
}

export function TemperatureCard({
  room,
  value: controlledValue,
  defaultValue = 23,
  min = 16,
  max = 30,
  onValueChange,
  mode,
  tone = 'aqua',
  size = 's',
  className,
  ...props
}: TemperatureCardProps) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const target = controlledValue ?? innerValue
  const theme = TILE_THEMES[tone]

  const updateTemp = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next))
    if (controlledValue === undefined) setInnerValue(clamped)
    onValueChange?.(clamped)
  }

  const btnStyle: React.CSSProperties = {
    backgroundColor: theme.dark
      ? alpha(theme.ink, 16)
      : theme.id === 'white'
        ? 'var(--glaze-n50)'
        : glass(0.8),
    color: theme.ink,
  }
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="temperature-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {room}
        </span>
        {mode && (
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            {mode}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => updateTemp(target - 1)}
          className={`glaze-hit-area inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full hover:brightness-95 glaze-focus ${PRESS_CLASS}`}
          style={btnStyle}
          aria-label="降低温度"
        >
          <MinusIcon size={14} weight="bold" />
        </button>
        <div className="font-glaze-display text-5xl leading-none font-bold tracking-tight whitespace-nowrap tabular-nums">
          {target}°
        </div>
        <button
          type="button"
          onClick={() => updateTemp(target + 1)}
          className={`glaze-hit-area inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full hover:brightness-95 glaze-focus ${PRESS_CLASS}`}
          style={btnStyle}
          aria-label="升高温度"
        >
          <PlusIcon size={14} weight="bold" />
        </button>
      </div>
      <div className="truncate text-center text-xs tabular-nums" style={{ color: theme.soft }}>
        室内 {(target + 0.4).toFixed(1)}°C
      </div>
    </Tile>
  )
}
