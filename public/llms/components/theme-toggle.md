# ThemeToggle

> Control for switching between light, dark, and system themes.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/theme-toggle
```

- **Registry JSON**: `/r/theme-toggle.json`
- **Import Path**: `@/components/ui/theme-toggle`
- **Exports**: `ThemeToggle`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/theme`

## API Reference

### ThemeToggle

Extends: `Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'icon' \| 'segmented'` | `'icon'` | icon is a single button switching between light and dark; segmented picks light, dark or system |
| `size?` | `'sm' \| 'md'` | `'md'` | — |
| `showLabels?` | `boolean` | `false` | Shows text next to the icons in the segmented style |
| `onThemeChange?` | `(theme: ThemePreference, eventDetails: ThemeToggleChangeEventDetails) => void` | — | Called on every switch; cancel it to keep the current theme |
| `ref?` | `React.Ref<HTMLElement>` | — | — |

### CSS Variables

- `--glaze-raised`
- `--glaze-shadow-subtle`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { Monitor, Moon, Sun } from '@phosphor-icons/react'
import { cn } from 'cn'
import { createChangeEventDetails, type ChangeEventDetails } from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'
import { useTheme, type ThemePreference } from '@/lib/theme'

export type ThemeToggleChangeEventDetails = ChangeEventDetails<'none' | 'trigger-press'>

export interface ThemeToggleProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'> {
  /** icon is a single button switching between light and dark; segmented picks light, dark or system */
  variant?: 'icon' | 'segmented'
  size?: 'sm' | 'md'
  /** Shows text next to the icons in the segmented style */
  showLabels?: boolean
  /** Called on every switch; cancel it to keep the current theme */
  onThemeChange?: (theme: ThemePreference, eventDetails: ThemeToggleChangeEventDetails) => void
  ref?: React.Ref<HTMLElement>
}

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: '浅色', Icon: Sun },
  { value: 'dark', label: '深色', Icon: Moon },
  { value: 'system', label: '跟随系统', Icon: Monitor },
]

/**
 * Light / dark theme switch for Glaze. Icons are swapped with the CSS `dark:` variant,
 * so the correct glyph is painted before hydration — no flash, no layout shift.
 */
export function ThemeToggle({
  variant = 'icon',
  size = 'md',
  showLabels = false,
  onThemeChange,
  className,
  ...props
}: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme()

  // Avoid a hydration mismatch: the stored preference is only known on the client.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const change = (next: ThemePreference, eventDetails: ThemeToggleChangeEventDetails) => {
    onThemeChange?.(next, eventDetails)
    if (!eventDetails.isCanceled) setTheme(next)
  }

  if (variant === 'segmented') {
    return (
      <BaseRadioGroup
        data-slot="theme-toggle"
        aria-label="主题"
        value={mounted ? theme : null}
        onValueChange={(next, eventDetails) => {
          if (next) change(next as ThemePreference, eventDetails)
        }}
        className={cn(
          'inline-flex shrink-0 items-center gap-0.5 rounded-full bg-glaze-n50 p-1',
          className,
        )}
        {...(props as React.ComponentProps<'div'>)}
      >
        {OPTIONS.map(({ value, label, Icon }) => {
          const active = mounted && theme === value
          return (
            <BaseRadio.Root
              key={value}
              value={value}
              nativeButton
              render={<button type="button" />}
              aria-label={label}
              title={label}
              className={cn(
                'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap outline-none select-none',
                'transition-[background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                size === 'sm' ? 'h-7 text-xs' : 'h-9 text-sm',
                showLabels
                  ? size === 'sm'
                    ? 'px-2.5'
                    : 'px-3.5'
                  : size === 'sm'
                    ? 'w-7'
                    : 'w-9',
                active
                  ? 'bg-glaze-raised text-glaze-n900 shadow-glaze-subtle'
                  : 'text-glaze-n600 hover:text-glaze-n900',
              )}
            >
              <Icon size={size === 'sm' ? 14 : 16} weight={active ? 'fill' : 'bold'} />
              {showLabels && <span>{label}</span>}
            </BaseRadio.Root>
          )
        })}
      </BaseRadioGroup>
    )
  }

  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
  const label = mounted
    ? resolvedTheme === 'dark'
      ? '切换到浅色模式'
      : '切换到深色模式'
    : '切换主题'

  return (
    <button
      data-slot="theme-toggle"
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'glaze-hit-area relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n900 outline-none select-none hover:bg-glaze-n100',
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        PRESS_CLASS,
        size === 'sm' ? 'h-8 w-8' : 'h-10 w-10',
        className,
      )}
      {...mergeProps<'button'>(
        { onClick: (event) => change(nextTheme, createChangeEventDetails('trigger-press', event)) },
        props as React.ComponentProps<'button'>,
      )}
    >
      <Sun
        size={size === 'sm' ? 15 : 17}
        weight="bold"
        className="transition-[opacity,rotate,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-50 dark:-rotate-90 dark:opacity-0"
      />
      <Moon
        size={size === 'sm' ? 15 : 17}
        weight="bold"
        className="absolute scale-50 rotate-90 opacity-0 transition-[opacity,rotate,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  )
}
```
