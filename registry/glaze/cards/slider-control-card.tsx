import * as React from 'react'
import { cn } from 'cn'
import { Slider } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SliderControlCardProps extends CardTileProps {
  /** Control name */
  label: string
  /** Value (controlled) */
  value?: number
  /** Default value */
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
  defaultValue = 68,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  unit = '%',
  hue = 'periwinkle',
  tone = 'white',
  size = 's',
  className,
  ...props
}: SliderControlCardProps) {
  const [innerVal, setInnerVal] = React.useState(defaultValue)
  const val = controlledValue ?? innerVal
  const theme = TILE_THEMES[tone]

  const handleChange = (v: number | readonly number[]) => {
    const next = typeof v === 'number' ? v : v[0]
    if (controlledValue === undefined) setInnerVal(next)
    onValueChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="slider-control-card" {...props}>
      <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <div className="font-glaze-display text-[48px] leading-none font-bold tabular-nums">
        {val}
        <span className="ml-0.5 text-[17px] font-bold" style={{ color: theme.soft }}>
          {unit}
        </span>
      </div>
      <Slider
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
