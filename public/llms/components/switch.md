# Switch

> Toggle switch with customizable accent hues.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/switch
```

- **Registry JSON**: `/r/switch.json`
- **Import Path**: `@/components/ui/switch`
- **Exports**: `Switch`, `SwitchThumb`
- **Base UI Primitive**: `@base-ui/react/switch` ([Base UI Docs](https://base-ui.com/react/components/switch))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Immediate binary settings (notifications, dark mode, feature toggles)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Checkbox](/llms/components/checkbox.md) | Changes that require clicking Save/Submit, or multi-selecting list rows |
| [Toggle](/llms/components/toggle.md) | Toolbar icon or label toggle buttons (bold, pin) |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Toggle switch state |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Switch

Extends: `React.ComponentProps<typeof BaseSwitch.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'accent'` | Background when on |
| `size?` | `'sm' \| 'md'` | `'md'` | — |

### SwitchThumb

Extends: `React.ComponentProps<typeof BaseSwitch.Thumb>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when turned on |
| `data-unchecked` | Present when turned off |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--switch-active-bg`
- `--switch-thumb-on`

## Source Code

```tsx
import * as React from 'react'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface SwitchProps extends React.ComponentProps<typeof BaseSwitch.Root> {
  /** Background when on */
  hue?: Hue | 'ink'
  size?: 'sm' | 'md'
}

const SwitchSizeContext = React.createContext<'sm' | 'md'>('md')

/** The switch itself; compose the text label with an outer `<label>` or Field. Renders the default SwitchThumb when children is omitted. */
export function Switch({
  hue = 'accent',
  size = 'md',
  className,
  style,
  children,
  ...props
}: SwitchProps) {
  const vars = {
    '--switch-active-bg': hue === 'ink' ? 'var(--glaze-inverse)' : HUE_PALETTES[hue][500],
    '--switch-thumb-on': hue === 'ink' ? 'var(--glaze-on-inverse)' : 'var(--glaze-on-accent)',
  } as React.CSSProperties

  return (
    <SwitchSizeContext.Provider value={size}>
      <BaseSwitch.Root
        data-slot="switch"
        data-size={size}
        className={cn(
          'glaze-hit-area group relative inline-flex shrink-0 cursor-pointer items-center justify-start rounded-full bg-glaze-n100 p-0.75 outline-none data-checked:bg-(--switch-active-bg)',
          'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
          'data-disabled:cursor-not-allowed data-disabled:opacity-45',
          size === 'sm' ? 'h-6 w-10' : 'h-7 w-12',
          className,
        )}
        style={
          typeof style === 'function'
            ? (state) => ({ ...vars, ...style(state) })
            : { ...vars, ...style }
        }
        {...props}
      >
        {children ?? <SwitchThumb />}
      </BaseSwitch.Root>
    </SwitchSizeContext.Provider>
  )
}

/** Round thumb inside the switch; its size follows the Switch's `size`. */
export function SwitchThumb({
  className,
  ...props
}: React.ComponentProps<typeof BaseSwitch.Thumb>) {
  const size = React.useContext(SwitchSizeContext)
  return (
    <BaseSwitch.Thumb
      data-slot="switch-thumb"
      className={cn(
        'block rounded-full bg-glaze-on-accent shadow-glaze-knob group-data-checked:bg-(--switch-thumb-on)',
        'will-change-transform transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        size === 'sm'
          ? 'h-4.5 w-4.5 group-data-checked:[transform:translate3d(16px,0,0)]'
          : 'h-5.5 w-5.5 group-data-checked:[transform:translate3d(20px,0,0)]',
        className,
      )}
      {...props}
    />
  )
}
```
