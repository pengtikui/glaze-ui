# ActionBar

> Floating or inline bulk-action bar shown on multi-selection.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/action-bar
```

- **Registry JSON**: `/r/action-bar.json`
- **Import Path**: `@/components/ui/action-bar`
- **Exports**: `ActionBar`, `ActionBarCount`, `ActionBarActions`, `ActionBarDismiss`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `motion`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Floating bottom bulk-action bar after multi-selecting table rows, files, or cards (page- or container-scoped)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toolbar](/llms/components/toolbar.md) | Fixed persistent toolbar at the top of a region |
| [ContextMenu](/llms/components/context-menu.md) | Right-click shortcuts for a single record |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | Bind to clear selection and dismiss the action bar |

- **Reduced Motion**: Toggles visibility immediately without slide motion when useReducedMotion is active

## API Reference

### ActionBar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | `true` | Whether the action bar is shown |
| `position?` | `ActionBarPosition` | `'floating'` | Position: floating is a pill floating at the bottom, inline sits in the document flow |
| `scope?` | `ActionBarScope` | `'page'` | Float scope (only with position="floating"): page fixes it to the bottom of the page, container floats it at the bottom of the nearest relative container |

### ActionBarCount

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | Number of selected items |

### ActionBarActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### ActionBarDismiss

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-position` | Position mode (floating | inline) |
| `data-scope` | Floating boundary scope (page | container, applies only when floating) |

### CSS Variables

- `--glaze-shadow-overlay`

## Source Code

```tsx
import * as React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export type ActionBarPosition = 'inline' | 'floating'
export type ActionBarScope = 'page' | 'container'

export interface ActionBarProps extends React.ComponentProps<'div'> {
  /** Whether the action bar is shown */
  open?: boolean
  /** Position: floating is a pill floating at the bottom, inline sits in the document flow */
  position?: ActionBarPosition
  /** Float scope (only with position="floating"): page fixes it to the bottom of the page, container floats it at the bottom of the nearest relative container */
  scope?: ActionBarScope
}

const ActionBarContext = React.createContext<ActionBarPosition>('floating')

const FLOAT_EASE = [0.22, 1, 0.36, 1] as const

export function ActionBar({
  open = true,
  position = 'floating',
  scope = 'page',
  className,
  ...props
}: ActionBarProps) {
  const reducedMotion = useReducedMotion()

  const bar = (
    <div
      data-slot="action-bar"
      data-position={position}
      data-scope={position === 'floating' ? scope : undefined}
      role="toolbar"
      aria-label="批量操作"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2.5',
        position === 'floating'
          ? 'glaze-on-dark rounded-full bg-glaze-ink px-4 py-2 text-glaze-n0 shadow-glaze-overlay'
          : 'w-full rounded-inner bg-glaze-periwinkle-50 px-4 py-2.5 text-glaze-periwinkle-900',
        className,
      )}
      {...props}
    />
  )

  return (
    <ActionBarContext.Provider value={position}>
      <AnimatePresence>
        {open &&
          (position === 'inline' ? (
            <motion.div
              key="action-bar-inline"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: FLOAT_EASE }}
              className="w-full"
            >
              {bar}
            </motion.div>
          ) : scope === 'container' ? (
            <motion.div
              key="action-bar-container"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: FLOAT_EASE }}
              className="pointer-events-none absolute inset-0 z-30 flex items-end justify-center p-4"
            >
              <motion.div
                initial={reducedMotion ? false : { y: 10, scale: 0.96 }}
                animate={{ y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { y: 8, scale: 0.96 }}
                transition={{ duration: 0.18, ease: FLOAT_EASE }}
                className="pointer-events-auto sticky bottom-4 max-w-full"
              >
                {bar}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="action-bar-page"
              initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: FLOAT_EASE }}
              className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
            >
              <div className="pointer-events-auto max-w-full">{bar}</div>
            </motion.div>
          ))}
      </AnimatePresence>
    </ActionBarContext.Provider>
  )
}

export interface ActionBarCountProps extends React.ComponentProps<'div'> {
  /** Number of selected items */
  count: number
}

export function ActionBarCount({ count, className, children, ...props }: ActionBarCountProps) {
  const position = React.useContext(ActionBarContext)
  return (
    <div
      data-slot="action-bar-count"
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      <span
        className={cn(
          'inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 font-glaze-mono text-[12px] font-semibold tabular-nums',
          position === 'floating'
            ? 'bg-glaze-periwinkle-500 text-glaze-on-accent'
            : 'bg-glaze-periwinkle-700 text-glaze-on-inverse',
        )}
      >
        {count}
      </span>
      <span className="text-[13px] font-semibold whitespace-nowrap">
        {children ?? `已选 ${count} 项`}
      </span>
    </div>
  )
}

export function ActionBarActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="action-bar-actions"
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
}

export function ActionBarDismiss({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const position = React.useContext(ActionBarContext)
  return (
    <button
      type="button"
      data-slot="action-bar-dismiss"
      aria-label="取消选择"
      className={cn(
        'inline-flex h-8 cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 text-[12px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        PRESS_CLASS,
        position === 'floating'
          ? 'text-glaze-n300 hover:bg-glaze-n0/15 hover:text-glaze-n0'
          : 'text-glaze-periwinkle-700 hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <X size={14} weight="bold" />
          <span>取消</span>
        </>
      )}
    </button>
  )
}
```
