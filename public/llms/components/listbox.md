# Listbox

> Always-visible option list for single or multiple selection.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/listbox
```

- **Registry JSON**: `/r/listbox.json`
- **Import Path**: `@/components/ui/listbox`
- **Exports**: `Listbox`, `ListboxLabel`, `ListboxList`, `ListboxItem`, `ListboxGroup`, `ListboxGroupLabel`
- **Base UI Primitive**: `@base-ui/react/listbox` ([Base UI Docs](https://base-ui.com/react/components/listbox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Options that stay visible in a card, sidebar, or settings page and are picked with one click
- Range selection, modifier-key multi-select, or arrow-key switching like a file list

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](/llms/components/select.md) | Values submitted with a form, or lists that should collapse to save space |
| [RadioGroup](/llms/components/radio-group.md) | 2–6 mutually exclusive options in a form |
| [CheckboxGroup](/llms/components/checkbox-group.md) | Options in a form that can be checked together |
| [Menu](/llms/components/menu.md) | Items that run an action instead of selecting a value |
| [SortableList](/llms/components/sortable-list.md) | Changing the order of the items |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move focus. Use ← / → in a horizontal list |
| `Home / End` | Jump to the first or last option |
| `Space / Enter` | Select the focused option, or toggle it in multiple mode |
| `Shift + ↑ / Shift + ↓` | Grow or shrink the selected range in multiple mode |
| `A–Z` | Jump to the option starting with the typed text |

## API Reference

### Listbox

Inherits standard Base UI / HTML element props.

### ListboxLabel

Extends: `React.ComponentProps<typeof BaseListbox.Label>`

Inherits standard Base UI / HTML element props.

### ListboxList

Extends: `Omit<React.ComponentProps<typeof BaseListbox.List>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | — |

### ListboxItem

Extends: `React.ComponentProps<typeof BaseListbox.Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description?` | `React.ReactNode` | — | Extra line of info below the option label |

### ListboxGroup

Extends: `React.ComponentProps<typeof BaseListbox.Group>`

Inherits standard Base UI / HTML element props.

### ListboxGroupLabel

Extends: `React.ComponentProps<typeof BaseListbox.GroupLabel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-selected` | Present on a selected option |
| `data-highlighted` | Present on the focused option |
| `data-disabled` | Present when the option or the whole list is disabled |
| `data-orientation` | List orientation (vertical | horizontal) |

## Source Code

```tsx
import * as React from 'react'
import { ListboxPreview as BaseListbox } from '@base-ui/react/listbox'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'

export interface ListboxItemProps extends React.ComponentProps<typeof BaseListbox.Item> {
  /** Extra line of info below the option label */
  description?: React.ReactNode
}

/**
 * Always-visible list root; renders no DOM. `multiple` toggles each option, `multiple="opt-in"`
 * replaces the selection unless a modifier key is held. The value isn't submitted with forms.
 * Built on a Base UI preview component, whose API may still change.
 */
export const Listbox = BaseListbox.Root

/** Visible name of the list; clicking it focuses the list. Without one, set `aria-label` on ListboxList. */
export function ListboxLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseListbox.Label>) {
  return (
    <BaseListbox.Label
      data-slot="listbox-label"
      className={cn('cursor-default text-sm font-medium text-glaze-n900', className)}
      {...props}
    />
  )
}

/** Options container. Set a height such as `max-h-72` in `className` to make it scroll. */
export function ListboxList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseListbox.List>, 'className'> & { className?: string }) {
  return (
    <BaseListbox.List
      data-slot="listbox-list"
      className={(state) =>
        cn(
          'relative flex w-full gap-0.5 overflow-auto outline-none',
          state.orientation === 'horizontal' ? 'flex-row' : 'flex-col',
          className,
        )
      }
      {...props}
    />
  )
}

export function ListboxItem({ className, children, description, ...props }: ListboxItemProps) {
  return (
    <BaseListbox.Item
      data-slot="listbox-item"
      className={cn(
        'flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-control px-3 py-2 text-sm text-glaze-n900 select-none outline-none',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-accent-500',
        'data-selected:bg-glaze-accent-100/70 data-selected:font-semibold data-selected:text-glaze-accent-900',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div data-slot="listbox-item-text" className="flex min-w-0 items-center gap-2 truncate">
          {children}
        </div>
        {description != null && (
          <span
            data-slot="listbox-item-description"
            className="truncate text-xs font-normal text-glaze-n600"
          >
            {description}
          </span>
        )}
      </div>
      <BaseListbox.ItemIndicator
        data-slot="listbox-item-indicator"
        className="shrink-0 text-glaze-accent-700"
      >
        <Check size={15} weight="bold" />
      </BaseListbox.ItemIndicator>
    </BaseListbox.Item>
  )
}

export function ListboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseListbox.Group>) {
  return (
    <BaseListbox.Group
      data-slot="listbox-group"
      className={cn('flex flex-col gap-0.5', className)}
      {...props}
    />
  )
}

export function ListboxGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseListbox.GroupLabel>) {
  return (
    <BaseListbox.GroupLabel
      data-slot="listbox-group-label"
      className={cn(
        'px-3 py-1.5 text-xs font-medium tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}
```
