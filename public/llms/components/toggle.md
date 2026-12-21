# Toggle

> Two-state pressable button for actions like bold, favorite, or pin.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toggle
```

- **Registry JSON**: `/r/toggle.json`
- **Import Path**: `@/components/ui/toggle`
- **Exports**: `Toggle`
- **Base UI Primitive**: `@base-ui/react/toggle` ([Base UI Docs](https://base-ui.com/react/components/toggle))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Standalone two-state button inside toolbars or cards (favorite, mute, filter active)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Switch](/llms/components/switch.md) | On/off sliders in settings pages |
| [ToggleGroup](/llms/components/toggle-group.md) | Multiple related toggle buttons grouped together (alignment, text formatting) |
| [Button](/llms/components/button.md) | One-shot actions without a persistent pressed state |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Toggle pressed / unpressed state |

## API Reference

### Toggle

Extends: `React.ComponentProps<typeof BaseToggle>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | — |
| `pressScale?` | `boolean` | `true` | Scales down slightly when pressed |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-pressed` | Present when the toggle is pressed |
| `data-disabled` | Present when disabled |

## Source Code

```tsx
import * as React from 'react'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { cn } from 'cn'
import { PRESS_CLASS, useIsPopupTrigger } from '@/lib/motion'

export interface ToggleProps extends React.ComponentProps<typeof BaseToggle> {
  size?: 'sm' | 'md'
  /** Scales down slightly when pressed */
  pressScale?: boolean
}

export function Toggle({
  size = 'md',
  pressScale = true,
  className,
  disabled,
  ...props
}: ToggleProps) {
  const isPopupTrigger = useIsPopupTrigger()
  const enablePressScale = !disabled && pressScale && !isPopupTrigger

  return (
    <BaseToggle
      data-slot="toggle"
      data-size={size}
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap select-none outline-none',
        enablePressScale
          ? PRESS_CLASS
          : 'transition-[background-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        'data-pressed:bg-glaze-inverse data-pressed:text-glaze-on-inverse',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        size === 'sm' ? 'h-8 px-3 text-[12px]' : 'h-10 px-4 text-[14px]',
        className,
      )}
      {...props}
    />
  )
}
```
