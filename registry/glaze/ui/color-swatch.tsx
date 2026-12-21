import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_LIST, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ColorSwatchSize = 'sm' | 'md' | 'lg'

export interface ColorSwatchGroupProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Selected color value or hue name (controlled) */
  value?: string
  /** Default selected value (uncontrolled) */
  defaultValue?: string
  /** Change callback */
  onValueChange?: (value: string) => void
  /** Swatch size */
  size?: ColorSwatchSize
  /** Renders the 9 Glaze preset pastel hues when children is omitted */
  hues?: readonly Hue[]
}

interface ColorSwatchContextValue {
  value?: string
  select: (next: string) => void
  size: ColorSwatchSize
}

const ColorSwatchContext = React.createContext<ColorSwatchContextValue>({
  select: () => {},
  size: 'md',
})

const DEFAULT_HUES: readonly Hue[] = HUE_LIST.map((p) => p.id)

export function ColorSwatchGroup({
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = 'md',
  hues = DEFAULT_HUES,
  className,
  children,
  ...props
}: ColorSwatchGroupProps) {
  const [uncontrolled, setUncontrolled] = React.useState<string | undefined>(defaultValue)
  const value = controlledValue !== undefined ? controlledValue : uncontrolled

  const select = React.useCallback(
    (next: string) => {
      if (controlledValue === undefined) setUncontrolled(next)
      onValueChange?.(next)
    },
    [controlledValue, onValueChange],
  )

  const ctx = React.useMemo(() => ({ value, select, size }), [value, select, size])

  return (
    <ColorSwatchContext.Provider value={ctx}>
      <div
        data-slot="color-swatch-group"
        role="radiogroup"
        className={cn('inline-flex flex-wrap items-center gap-2', className)}
        {...props}
      >
        {children ??
          hues.map((hue) => (
            <ColorSwatch
              key={hue}
              value={hue}
              color={HUE_PALETTES[hue][500]}
              aria-label={HUE_PALETTES[hue].cn}
            />
          ))}
      </div>
    </ColorSwatchContext.Provider>
  )
}

export interface ColorSwatchProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Option value (e.g. a Hue name or CSS color) */
  value: string
  /** Swatch background; defaults to the Glaze 500 accent for value */
  color?: string
}

const SWATCH_SIZE: Record<ColorSwatchSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
}

export function ColorSwatch({
  value,
  color,
  className,
  style,
  onClick,
  ...props
}: ColorSwatchProps) {
  const ctx = React.useContext(ColorSwatchContext)
  const checked = ctx.value === value
  const resolvedColor =
    color ?? (value in HUE_PALETTES ? HUE_PALETTES[value as Hue][500] : value)

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      data-slot="color-swatch"
      data-checked={checked ? '' : undefined}
      onClick={(e) => {
        ctx.select(value)
        onClick?.(e)
      }}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-on-accent outline-none',
        PRESS_CLASS,
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        checked && 'ring-2 ring-glaze-n900 ring-offset-2 ring-offset-glaze-n0',
        SWATCH_SIZE[ctx.size],
        className,
      )}
      style={{ backgroundColor: resolvedColor, ...style }}
      {...props}
    >
      {checked && <Check size={ctx.size === 'sm' ? 12 : 15} weight="bold" />}
    </button>
  )
}
