import * as React from 'react'
import { cn } from 'cn'
import { Slider } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface SliderControlCardProps extends CardTileProps<'s' | 'w'> {
  /** Control name */
  label: string
  /** Value (controlled) */
  value?: number
  /** Value at first; the minimum when omitted */
  defaultValue?: number
  /** Minimum value */
  min?: number
  /** Maximum value */
  max?: number
  /** Step */
  step?: number
  /** Called when the value changes */
  onValueChange?: (value: number) => void
  /** Unit */
  unit?: string
  /** Slider hue */
  hue?: Hue
}

export function SliderControlCard({
  label,
  value: controlledValue,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  unit = '%',
  hue = 'accent',
  tone = 'white',
  size = 's',
  className,
  ...props
}: SliderControlCardProps) {
  const [innerVal, setInnerVal] = React.useState(defaultValue ?? min)
  const val = controlledValue ?? innerVal
  const theme = TILE_THEMES[tone]

  const handleChange = (v: number | readonly number[]) => {
    const next = typeof v === 'number' ? v : v[0]
    if (controlledValue === undefined) setInnerVal(next)
    onValueChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="slider-control-card" {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <div className="font-glaze-display text-5xl leading-none font-bold tabular-nums">
        {val}
        <span className="ms-0.5 text-base font-semibold" style={{ color: theme.soft }}>
          {unit}
        </span>
      </div>
      <Slider
        aria-label={label}
        value={val}
        min={min}
        max={max}
        step={step}
        onValueChange={handleChange}
        hue={hue}
      />
    </Tile>
  )
}
