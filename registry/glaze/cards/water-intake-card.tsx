import * as React from 'react'
import { cn } from 'cn'
import { DropIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface WaterIntakeCardProps extends CardTileProps<'s'> {
  /** Cups (controlled) */
  value?: number
  /** Default cups */
  defaultValue?: number
  /** Daily goal in cups */
  goal?: number
  /** Called when the cup count changes */
  onValueChange?: (cups: number) => void
}

export function WaterIntakeCard({
  value: controlledValue,
  defaultValue = 0,
  goal = 8,
  onValueChange,
  tone = 'sky',
  size = 's',
  className,
  ...props
}: WaterIntakeCardProps) {
  const [innerCups, setInnerCups] = React.useState(defaultValue)
  const cups = controlledValue ?? innerCups
  const theme = TILE_THEMES[tone]

  const increment = () => {
    const next = cups >= goal ? 0 : cups + 1
    if (controlledValue === undefined) setInnerCups(next)
    onValueChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="water-intake-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" style={{ color: theme.soft }}>
          今日饮水
        </span>
        <DropIcon size={18} weight="fill" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-glaze-display text-5xl leading-none font-bold tabular-nums">
          {cups}
        </span>
        <span className="text-base font-semibold" style={{ color: theme.soft }}>
          / {goal} 杯
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs whitespace-nowrap tabular-nums" style={{ color: theme.soft }}>
          {cups * 250} ml
        </span>
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'primary'}
          onClick={increment}
        >
          <bdi dir="ltr">{cups >= goal ? '重置' : '+1 杯'}</bdi>
        </Button>
      </div>
    </Tile>
  )
}
