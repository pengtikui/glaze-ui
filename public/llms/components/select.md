# Select

> Dropdown select control with option groups and search.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/select
```

- **Registry JSON**: `/r/select.json`
- **Import Path**: `@/components/ui/select`
- **Exports**: `Select`, `SelectFilterProvider`, `useSelectFilter`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectList`, `SelectInput`, `SelectClear`, `SelectEmpty`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`
- **Base UI Primitive**: `@base-ui/react/select` ([Base UI Docs](https://base-ui.com/react/components/select))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/input`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Single or multiple selection from fixed options, collapsed afterward with the result shown on the trigger
- Form fields such as status, country, role, or sort order
- Longer lists: wrap it in SelectFilterProvider to add a search box at the top of the dropdown

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox](/llms/components/combobox.md) | Typing directly into the field to find an option, or multi-select tags (ComboboxTagInput) |
| [Listbox](/llms/components/listbox.md) | Options that stay visible on the page and are not submitted with a form |
| [Autocomplete](/llms/components/autocomplete.md) | Allowing arbitrary user text outside the suggestion list |
| [SegmentedControl](/llms/components/segmented-control.md) | 2–4 short options that are faster to click inline |
| [Menu](/llms/components/menu.md) | Items execute actions or commands instead of selecting a form value |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter / ↓` | Open the option list |
| `↑ / ↓` | Highlight the previous or next option |
| `Enter` | Select the highlighted option and close the list. In multiple mode, toggle the option and keep the list open |
| `Esc` | Close the list and keep the current selection |
| `A–Z` | Filter the open list inside SelectFilterProvider |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Select

Inherits standard Base UI / HTML element props.

### SelectFilterProvider

Extends: `React.ComponentProps<typeof BaseSelect.FilterProvider>`

Inherits standard Base UI / HTML element props.

### useSelectFilter

Inherits standard Base UI / HTML element props.

### SelectTrigger

Extends: `React.ComponentProps<typeof BaseSelect.Trigger>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | Height: sm 32px, md 40px |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### SelectValue

Extends: `React.ComponentProps<typeof BaseSelect.Value>`

Inherits standard Base UI / HTML element props.

### SelectContent

Extends: `React.ComponentProps<typeof BaseSelect.Popup>, Pick<
      React.ComponentProps<typeof BaseSelect.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'alignItemWithTrigger'
    >`

Inherits standard Base UI / HTML element props.

### SelectList

Extends: `React.ComponentProps<typeof BaseSelect.List>`

Inherits standard Base UI / HTML element props.

### SelectInput

Extends: `Omit<React.ComponentProps<typeof BaseSelect.Input>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Goes on the input shell |

### SelectClear

Extends: `React.ComponentProps<typeof BaseSelect.Clear>`

Inherits standard Base UI / HTML element props.

### SelectEmpty

Extends: `React.ComponentProps<typeof BaseSelect.Empty>`

Inherits standard Base UI / HTML element props.

### SelectItem

Extends: `React.ComponentProps<typeof BaseSelect.Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description?` | `React.ReactNode` | — | Extra line of info below the option label |

### SelectGroup

Extends: `React.ComponentProps<typeof BaseSelect.Group>`

Inherits standard Base UI / HTML element props.

### SelectLabel

Extends: `React.ComponentProps<typeof BaseSelect.GroupLabel>`

Inherits standard Base UI / HTML element props.

### SelectSeparator

Extends: `React.ComponentProps<typeof BaseSelect.Separator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the dropdown list is open |
| `data-highlighted` | Present on the keyboard- or pointer-highlighted item |
| `data-selected` | Present on the currently selected item |
| `data-starting-style` | Present on the initial enter animation frame |
| `data-ending-style` | Present on the final exit animation frame |

### CSS Variables

- `--transform-origin`
- `--anchor-width`

## Source Code

```tsx
import * as React from 'react'
import { Select as BaseSelect } from '@base-ui/react/select'
import { CaretUpDown, Check, MagnifyingGlass, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { InputGroup, InputGroupAddon } from '@/components/ui/input'
import {
  CONTROL_SOFT,
  CONTROL_WHITE,
  PILL_CONTROL,
  POPUP_SURFACE,
  POPUP_TRANSITION_CLASS,
} from '@/lib/motion'

export interface SelectTriggerProps extends React.ComponentProps<typeof BaseSelect.Trigger> {
  /** Height: sm 32px, md 40px */
  size?: 'sm' | 'md'
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

/** Select root; renders no DOM. When `items` is passed, SelectValue shows the selected item's label automatically. */
export const Select = BaseSelect.Root

const SelectFilterContext = React.createContext(false)

/**
 * Makes the wrapped Select searchable. Inside it, SelectContent holds a SelectInput, a SelectEmpty
 * and a SelectList with the options. Base UI marks filtering as preview, so its API may still change.
 */
export function SelectFilterProvider(
  props: React.ComponentProps<typeof BaseSelect.FilterProvider>,
) {
  return (
    <SelectFilterContext.Provider value={true}>
      <BaseSelect.FilterProvider {...props} />
    </SelectFilterContext.Provider>
  )
}

/** Locale-aware `contains`, `startsWith` and `endsWith` for SelectFilterProvider's `filter`. */
export const useSelectFilter = BaseSelect.useFilter

export function SelectTrigger({
  size = 'md',
  surface = 'soft',
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        'inline-flex w-full cursor-pointer items-center justify-between gap-2 px-4 text-glaze-n900',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        size === 'sm' ? 'h-8 text-sm' : 'h-10 text-sm',
        'data-disabled:cursor-not-allowed data-disabled:opacity-45',
        'data-invalid:ring-2 data-invalid:ring-inset data-invalid:ring-glaze-coral-500',
        className,
      )}
      {...props}
    >
      {children}
      <BaseSelect.Icon data-slot="select-icon" className="shrink-0 text-glaze-n500">
        <CaretUpDown size={15} weight="bold" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

export function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Value>) {
  return (
    <BaseSelect.Value
      data-slot="select-value"
      className={cn('truncate font-medium data-placeholder:text-glaze-n500', className)}
      {...props}
    />
  )
}

export interface SelectContentProps
  extends React.ComponentProps<typeof BaseSelect.Popup>,
    Pick<
      React.ComponentProps<typeof BaseSelect.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'alignItemWithTrigger'
    > {}

/**
 * Dropdown panel. `className` goes on the panel; override the list height with something like
 * `[&_[data-slot=select-list]]:max-h-96`. Inside SelectFilterProvider, wrap the options in SelectList yourself.
 */
export function SelectContent({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  alignItemWithTrigger = false,
  className,
  children,
  ...props
}: SelectContentProps) {
  const filterable = React.useContext(SelectFilterContext)
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="z-50"
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={cn(
            POPUP_SURFACE,
            POPUP_TRANSITION_CLASS,
            'min-w-(--anchor-width) overflow-hidden p-1.5',
            className,
          )}
          {...props}
        >
          {filterable ? children : <SelectList>{children}</SelectList>}
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

/** Scrollable options list. SelectContent adds it for you, except inside SelectFilterProvider. */
export function SelectList({ className, ...props }: React.ComponentProps<typeof BaseSelect.List>) {
  return (
    <BaseSelect.List
      data-slot="select-list"
      className={cn(
        'max-h-70 overflow-y-auto outline-none',
        // Separators would dangle once a group has no matches
        '[&:has(>[data-slot=select-group][hidden])>[data-slot=select-separator]]:hidden',
        className,
      )}
      {...props}
    />
  )
}

export interface SelectInputProps
  extends Omit<React.ComponentProps<typeof BaseSelect.Input>, 'className'> {
  /** Goes on the input shell */
  className?: string
}

/** Search box at the top of the panel, with a clear button. Give it an `aria-label`. */
export function SelectInput({ className, ...props }: SelectInputProps) {
  return (
    <InputGroup data-slot="select-input" size="sm" className={cn('mb-1.5 px-3', className)}>
      <InputGroupAddon>
        <MagnifyingGlass size={15} />
      </InputGroupAddon>
      <BaseSelect.Input
        data-slot="select-input-control"
        className="h-full w-0 flex-1 bg-transparent text-glaze-n900 outline-none placeholder:text-glaze-n500"
        {...props}
      />
      <InputGroupAddon align="inline-end">
        <SelectClear />
      </InputGroupAddon>
    </InputGroup>
  )
}

/** Clears the search text, not the selected value; shown only while there is text. */
export function SelectClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseSelect.Clear>) {
  return (
    <BaseSelect.Clear
      data-slot="select-clear"
      className={cn(
        'glaze-hit-area inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...props}
    >
      {children ?? <X size={14} weight="bold" />}
    </BaseSelect.Clear>
  )
}

/** Message shown when no option matches the search text. */
export function SelectEmpty({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Empty>) {
  return (
    <BaseSelect.Empty
      data-slot="select-empty"
      className={cn('px-3 py-5 text-center text-sm text-glaze-n600', className)}
      {...props}
    />
  )
}

export interface SelectItemProps extends React.ComponentProps<typeof BaseSelect.Item> {
  /** Extra line of info below the option label */
  description?: React.ReactNode
}

export function SelectItem({ className, children, description, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      className={cn(
        'flex cursor-pointer items-center justify-between gap-3 rounded-item px-3 py-2 text-sm text-glaze-n900 select-none outline-none',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'data-highlighted:bg-glaze-n50',
        'data-selected:bg-glaze-accent-100/70 data-selected:font-semibold data-selected:text-glaze-accent-900',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col">
        <BaseSelect.ItemText data-slot="select-item-text" className="truncate">
          {children}
        </BaseSelect.ItemText>
        {description != null && (
          <span
            data-slot="select-item-description"
            className="truncate text-xs font-normal text-glaze-n600"
          >
            {description}
          </span>
        )}
      </div>
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className="shrink-0 text-glaze-accent-700"
      >
        <Check size={15} weight="bold" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}

export function SelectGroup({ className, ...props }: React.ComponentProps<typeof BaseSelect.Group>) {
  return <BaseSelect.Group data-slot="select-group" className={className} {...props} />
}

export function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.GroupLabel>) {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-label"
      className={cn(
        'px-3 py-1.5 text-xs font-medium tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Separator>) {
  return (
    <BaseSelect.Separator
      data-slot="select-separator"
      className={cn('my-1 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}
```
