# SegmentedControl

> Pill-shaped switcher for selecting one option from a small set.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/segmented-control
```

- **Registry JSON**: `/r/segmented-control.json`
- **Import Path**: `@/components/ui/segmented-control`
- **Exports**: `SegmentedControl`, `SegmentedControlItem`, `SegmentedControlBadge`
- **Base UI Primitive**: `@base-ui/react/tabs` ([Base UI Docs](https://base-ui.com/react/components/tabs))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Instant switching between 2–5 mutually exclusive views, ranges, or filters (e.g. Day / Week / Month)
- Compact mode switcher for toolbars or card headers

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tabs](/llms/components/tabs.md) | When each option owns a dedicated content panel (TabPanel) |
| [RadioGroup](/llms/components/radio-group.md) | Form submission choices with multi-line descriptions |
| [Select](/llms/components/select.md) | More than 5 options or long labels that do not fit in a horizontal pill bar |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus to the adjacent segment without changing the selection |
| `Home / End` | Focus the first or last segment |
| `Enter / Space` | Select the focused segment |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### SegmentedControl

Extends: `Omit<
    React.ComponentProps<typeof BaseTabs.Root>,
    'value' | 'defaultValue' | 'onValueChange' | 'className'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options?` | `SegmentedOption<T>[]` | — | Option data; or write SegmentedControlItem directly as children |
| `value?` | `T` | — | — |
| `defaultValue?` | `T` | — | — |
| `onValueChange?` | `(value: T) => void` | — | — |
| `size?` | `'sm' \| 'md'` | `'md'` | — |
| `dark?` | `boolean` | `false` | On a dark background |
| `className?` | `string` | — | Goes on the pill track; change width, background and corner radius here |

### SegmentedControlItem

Extends: `React.ComponentProps<typeof BaseTabs.Tab>`

Inherits standard Base UI / HTML element props.

### SegmentedControlBadge

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `SegmentedOption`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `T` | Yes |
| `label` | `React.ReactNode` | Yes |
| `icon` | `React.ReactNode` | No |
| `badge` | `React.ReactNode` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-active` | Present on the active segment item |
| `data-disabled` | Present when the segment item is disabled |

### CSS Variables

- `--active-tab-left`
- `--active-tab-width`

## Source Code

```tsx
import * as React from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { cn } from 'cn'

export interface SegmentedControlProps<T extends string = string>
  extends Omit<
    React.ComponentProps<typeof BaseTabs.Root>,
    'value' | 'defaultValue' | 'onValueChange' | 'className'
  > {
  /** Option data; or write SegmentedControlItem directly as children */
  options?: SegmentedOption<T>[]
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  size?: 'sm' | 'md'
  /** On a dark background */
  dark?: boolean
  /** Goes on the pill track; change width, background and corner radius here */
  className?: string
}

export interface SegmentedOption<T extends string = string> {
  value: T
  label: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
}

const SegmentedControlContext = React.createContext<{ size: 'sm' | 'md'; dark: boolean }>({
  size: 'md',
  dark: false,
})

/**
 * Segmented control. `options` generates the items, or write SegmentedControlItem in children.
 * The raised pill under the selected item is rendered automatically (`data-slot="segmented-control-indicator"`).
 */
export function SegmentedControl<T extends string = string>({
  options,
  onValueChange,
  size = 'md',
  dark = false,
  className,
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: SegmentedControlProps<T>) {
  const context = React.useMemo(() => ({ size, dark }), [size, dark])
  return (
    <SegmentedControlContext.Provider value={context}>
      <BaseTabs.Root
        data-slot="segmented-control-root"
        className="contents"
        onValueChange={onValueChange ? (value) => onValueChange(value as T) : undefined}
        {...props}
      >
        <BaseTabs.List
          data-slot="segmented-control"
          data-size={size}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          className={cn(
            'relative isolate inline-flex w-fit items-center rounded-full p-1',
            dark ? 'glaze-on-dark bg-glaze-n0/12' : 'bg-glaze-n50',
            className,
          )}
        >
          {options?.map((option) => (
            <SegmentedControlItem key={option.value} value={option.value}>
              {option.icon}
              <span>{option.label}</span>
              {option.badge !== undefined && (
                <SegmentedControlBadge>{option.badge}</SegmentedControlBadge>
              )}
            </SegmentedControlItem>
          ))}
          {children}
          <SegmentedControlIndicator />
        </BaseTabs.List>
      </BaseTabs.Root>
    </SegmentedControlContext.Provider>
  )
}

export function SegmentedControlItem({
  className,
  ...props
}: React.ComponentProps<typeof BaseTabs.Tab>) {
  const { size, dark } = React.useContext(SegmentedControlContext)
  return (
    <BaseTabs.Tab
      data-slot="segmented-control-item"
      className={cn(
        'relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap select-none outline-none',
        'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        size === 'sm' ? 'h-7 px-3 text-xs' : 'h-8 px-4 text-sm',
        dark
          ? 'text-glaze-n0/75 hover:text-glaze-n0 data-active:text-glaze-n900'
          : 'text-glaze-n700 hover:text-glaze-n900 data-active:text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

/** Count on the right of the option */
export function SegmentedControlBadge({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="segmented-control-badge"
      className={cn(
        'rounded-full bg-glaze-n50 px-1.5 py-0.5 text-xs font-medium text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}

function SegmentedControlIndicator() {
  return (
    <BaseTabs.Indicator
      data-slot="segmented-control-indicator"
      className={cn(
        'pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-glaze-raised shadow-glaze-subtle',
        'h-(--active-tab-height) w-(--active-tab-width)',
        '[transform:translate3d(var(--active-tab-left),var(--active-tab-top),0)]',
        'will-change-[transform,width] transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
      )}
    />
  )
}
```
