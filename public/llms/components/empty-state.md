# EmptyState

> Placeholder view with prompt and actions for empty lists, tables, or chats.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/empty-state
```

- **Registry JSON**: `/r/empty-state.json`
- **Import Path**: `@/components/ui/empty-state`
- **Exports**: `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`
- **NPM Dependencies**: `cn`, `kubai-icons-react`
- **Registry Dependencies**: `@glaze/feature-icon`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Placeholder message and next-step actions when lists, tables, searches, or chats are empty
- Consistent replacement for ad-hoc centered empty blocks

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert](/llms/components/alert.md) | Top-level warning or error notice when primary page content is still present |
| [Skeleton](/llms/components/skeleton.md) | Data is still loading and not yet confirmed empty |

## API Reference

### EmptyState

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `EmptyStateSize` | `'md'` | Size: sm for tables or compact cards, md default, lg for full pages |
| `surface?` | `EmptyStateSurface` | `'transparent'` | Surface: transparent blends into the container, soft has a light gray background |

### EmptyStateIcon

Inherits standard Base UI / HTML element props.

### EmptyStateTitle

Extends: `React.ComponentProps<'h3'>`

Inherits standard Base UI / HTML element props.

### EmptyStateDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### EmptyStateActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-size` | Size preset (sm | md | lg) |
| `data-surface` | Surface background (transparent | soft) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import InboxIcon from 'kubai-icons-react/icons/inbox'
import { FeatureIcon, type FeatureIconProps, type FeatureIconSize } from '@/components/ui/feature-icon'
import { useTileTheme } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type EmptyStateSize = 'sm' | 'md' | 'lg'
export type EmptyStateSurface = 'transparent' | 'soft'

export interface EmptyStateProps extends React.ComponentProps<'div'> {
  /** Size: sm for tables or compact cards, md default, lg for full pages */
  size?: EmptyStateSize
  /** Surface: transparent blends into the container, soft has a light gray background */
  surface?: EmptyStateSurface
}

const EmptyStateContext = React.createContext<EmptyStateSize>('md')

const ROOT_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'gap-2 px-4 py-6',
  md: 'gap-3 px-6 py-10',
  lg: 'gap-3.5 px-6 py-14',
}

export function EmptyState({
  size = 'md',
  surface = 'transparent',
  className,
  ...props
}: EmptyStateProps) {
  return (
    <EmptyStateContext.Provider value={size}>
      <div
        data-slot="empty-state"
        data-size={size}
        data-surface={surface}
        className={cn(
          'mx-auto flex w-full flex-col items-center justify-center text-center',
          ROOT_SIZE_CLASSES[size],
          surface === 'soft' && 'rounded-inner bg-glaze-n25',
          className,
        )}
        {...props}
      />
    </EmptyStateContext.Provider>
  )
}

const ICON_SIZE: Record<EmptyStateSize, FeatureIconSize> = {
  sm: 'lg',
  md: 'xl',
  lg: '2xl',
}

/** FeatureIcon sized by the empty state; shows an inbox when there are no children. */
export function EmptyStateIcon({ surface = 'tinted', children, ...props }: FeatureIconProps) {
  const size = React.useContext(EmptyStateContext)
  return (
    <FeatureIcon data-slot="empty-state-icon" surface={surface} size={ICON_SIZE[size]} {...props}>
      {children ?? <InboxIcon />}
    </FeatureIcon>
  )
}

const TITLE_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'text-base leading-5',
  md: 'text-lg leading-6',
  lg: 'text-xl',
}

export function EmptyStateTitle({ className, style, ...props }: React.ComponentProps<'h3'>) {
  const size = React.useContext(EmptyStateContext)
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <h3
      data-slot="empty-state-title"
      className={cn(
        'm-0 max-w-md font-glaze-display font-semibold',
        !isTinted && 'text-glaze-n900',
        TITLE_SIZE_CLASSES[size],
        className,
      )}
      style={isTinted ? { color: theme.ink, ...style } : style}
      {...props}
    />
  )
}

const DESC_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'text-xs leading-5',
  md: 'text-sm leading-relaxed',
  lg: 'text-sm leading-relaxed',
}

export function EmptyStateDescription({ className, style, ...props }: React.ComponentProps<'p'>) {
  const size = React.useContext(EmptyStateContext)
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <p
      data-slot="empty-state-description"
      className={cn(
        'm-0 max-w-sm',
        !isTinted && 'text-glaze-n600',
        DESC_SIZE_CLASSES[size],
        className,
      )}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

export function EmptyStateActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn('mt-1 flex flex-wrap items-center justify-center gap-2 empty:hidden', className)}
      {...props}
    />
  )
}
```
