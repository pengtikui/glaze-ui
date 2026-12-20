# ColorSwatch (色板选择)

> 紧凑的圆点色板单选器，默认内置 9 种柔彩色系。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/color-swatch
```

- **Registry JSON**: `/r/color-swatch.json`
- **Import Path**: `@/components/ui/color-swatch`
- **Exports**: `ColorSwatchGroup`, `ColorSwatch`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 从预设色板（默认 Glaze 9 色系或自定义色值）中选择主题色或标签色

| Alternative | When to Choose It Instead |
| --- | --- |
| [RadioGroup (单选框组)](/llms/components/radio-group.md) | 选项以文字说明为主而非直观色块 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 在色块间切换选择 |
| `Space / Enter` | 确认当前色块 |

## API Reference

### ColorSwatchGroup

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | 当前选中的色值或色系名（受控） |
| `defaultValue?` | `string` | — | 默认选中值（非受控） |
| `onValueChange?` | `(value: string) => void` | — | 变更回调 |
| `size?` | `ColorSwatchSize` | `'md'` | 色块尺寸 |
| `hues?` | `readonly Hue[]` | `DEFAULT_HUES` | 不传 children 时渲染 Glaze 9 种预设柔彩 |

### ColorSwatch

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | 选项值（如 Hue 名称或 CSS 颜色） |
| `color?` | `string` | — | 色块背景色，默认取 value 对应的 Glaze 500 强调色 |

### Supporting Types

#### `ColorSwatchContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | No |
| `select` | `(next: string) => void` | Yes |
| `size` | `ColorSwatchSize` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | 当前选中色块 |

## Source Code

```tsx
import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_LIST, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ColorSwatchSize = 'sm' | 'md' | 'lg'

export interface ColorSwatchGroupProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** 当前选中的色值或色系名（受控） */
  value?: string
  /** 默认选中值（非受控） */
  defaultValue?: string
  /** 变更回调 */
  onValueChange?: (value: string) => void
  /** 色块尺寸 */
  size?: ColorSwatchSize
  /** 不传 children 时渲染 Glaze 9 种预设柔彩 */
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
  /** 选项值（如 Hue 名称或 CSS 颜色） */
  value: string
  /** 色块背景色，默认取 value 对应的 Glaze 500 强调色 */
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
```
