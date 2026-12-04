# Button (按钮)

> 全圆胶囊按钮，提供 7 种语义与表面变体，独立使用时启用 0.97 按压缩放，作为浮层触发器时自动禁用缩放以防锚点抖动。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/button
```

- **Registry JSON**: `/r/button.json`
- **Import Path**: `@/components/ui/button`
- **Exports**: `Button`
- **Base UI Primitive**: `@base-ui/react/button` ([Base UI Docs](https://base-ui.com/react/components/button))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## API Reference

### Button

Extends: `Omit<React.ComponentPropsWithoutRef<typeof BaseButton>, 'className' | 'style'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `ButtonVariant` | `'primary'` | — |
| `size?` | `ButtonSize` | `'md'` | — |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `pressScale?` | `boolean` | `true` | Enable scale(0.97) tactile press feedback. Automatically disabled when used as a popup trigger. |
| `className?` | `string` | — | — |
| `style?` | `React.CSSProperties` | — | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | 按钮处于禁用态时添加 |
| `data-popup-open` | 当按钮作为浮层触发器且浮层打开时添加 |

### CSS Variables

- `--glaze-dur-fast`

## Source Code

```tsx
import * as React from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'
import { PRESS_CLASS, useIsPopupTrigger } from '@/lib/motion'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'soft'
  | 'danger'
  | 'dark-surface'
  | 'dark-on-coral'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseButton>, 'className' | 'style'> {
  variant?: ButtonVariant
  size?: ButtonSize
  hue?: Hue
  /** Enable scale(0.97) tactile press feedback. Automatically disabled when used as a popup trigger. */
  pressScale?: boolean
  className?: string
  style?: React.CSSProperties
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      hue = 'periwinkle',
      pressScale = true,
      className,
      style,
      disabled,
      ...props
    },
    ref,
  ) {
    const isPopupTrigger = useIsPopupTrigger()
    const enablePressScale = !disabled && pressScale && !isPopupTrigger

    const palette = HUE_PALETTES[hue]
    const softStyle: React.CSSProperties | undefined =
      variant === 'soft'
        ? { backgroundColor: palette[100], color: palette[700], ...style }
        : style

    return (
      <BaseButton
        ref={ref}
        disabled={disabled}
        className={cn(
          'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none outline-none',
          enablePressScale
            ? PRESS_CLASS
            : 'transition-[background-color,color,filter,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
          'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
          'data-disabled:pointer-events-none data-disabled:opacity-45',
          size === 'sm' && 'h-8 px-3.5 text-[12px]',
          size === 'md' && 'h-11 px-5 text-[14px]',
          size === 'lg' && 'h-12 px-6 text-[15px]',
          size === 'icon' && 'h-10 w-10 p-0',
          variant === 'primary' &&
            'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover data-popup-open:bg-glaze-inverse-hover',
          variant === 'secondary' &&
            'bg-glaze-n50 text-glaze-n900 hover:bg-glaze-n100 data-popup-open:bg-glaze-n100',
          variant === 'ghost' &&
            'bg-transparent text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900 data-popup-open:bg-glaze-n50 data-popup-open:text-glaze-n900',
          variant === 'soft' &&
            'hover:brightness-[0.96] data-popup-open:brightness-[0.96]',
          variant === 'danger' &&
            'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-300/70 data-popup-open:bg-glaze-coral-300/70',
          variant === 'dark-surface' &&
            'bg-white/15 text-white hover:bg-white/25 data-popup-open:bg-white/25',
          variant === 'dark-on-coral' &&
            'bg-glaze-coral-900 text-glaze-on-inverse hover:brightness-90 data-popup-open:brightness-90',
          className,
        )}
        style={softStyle}
        {...props}
      />
    )
  },
)
```
