# KeyValueList

> Key-value property list with copy support and masked secret reveal.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/key-value-list
```

- **Registry JSON**: `/r/key-value-list.json`
- **Import Path**: `@/components/ui/key-value-list`
- **Exports**: `KeyValueList`, `KeyValueItem`, `KeyValueLabel`, `KeyValueValue`, `KeyValueSecret`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tile`

## When to Use & Alternatives

- Read-only property lists for object details, ticket metadata, environment configs, or secrets
- Built-in copy action and masked secret reveal (KeyValueSecret)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Table](/llms/components/table.md) | Comparing multiple homogeneous records across rows and columns |
| [JsonViewer](/llms/components/json-viewer.md) | Inspecting raw JSON payloads with arbitrary nesting depth |

## API Reference

### KeyValueList

Extends: `React.ComponentProps<'dl'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout?` | `KeyValueLayout` | `'list'` | Layout: list separates rows, grid is a compact two-column layout |

### KeyValueItem

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### KeyValueLabel

Extends: `React.ComponentProps<'dt'>`

Inherits standard Base UI / HTML element props.

### KeyValueValue

Extends: `React.ComponentProps<'dd'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `copyValue?` | `string` | — | When passed, a copy button is shown on the right |
| `mono?` | `boolean` | `false` | Uses a monospace font |

### KeyValueSecret

Extends: `Omit<React.ComponentProps<'dd'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Full secret value |
| `visiblePrefix?` | `number` | `8` | Length of the plaintext prefix kept visible |
| `copyable?` | `boolean` | `true` | Allows copying |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-layout` | Layout mode (list | grid) |
| `data-revealed` | Present when a masked secret is revealed |

## Source Code

```tsx
import * as React from 'react'
import { Eye, EyeSlash } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CopyButton } from '@/components/ui/copy-button'
import { useTileTheme } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'

export type KeyValueLayout = 'list' | 'grid'

export interface KeyValueListProps extends React.ComponentProps<'dl'> {
  /** Layout: list separates rows, grid is a compact two-column layout */
  layout?: KeyValueLayout
}

const KeyValueContext = React.createContext<KeyValueLayout>('list')

export function KeyValueList({ layout = 'list', className, ...props }: KeyValueListProps) {
  return (
    <KeyValueContext.Provider value={layout}>
      <dl
        data-slot="key-value-list"
        data-layout={layout}
        className={cn(
          'm-0 w-full text-[14px]',
          layout === 'grid'
            ? 'grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2'
            : 'flex flex-col divide-y divide-glaze-n50',
          className,
        )}
        {...props}
      />
    </KeyValueContext.Provider>
  )
}

export function KeyValueItem({ className, ...props }: React.ComponentProps<'div'>) {
  const layout = React.useContext(KeyValueContext)
  return (
    <div
      data-slot="key-value-item"
      className={cn(
        'flex min-w-0 items-center justify-between gap-3',
        layout === 'list' && 'py-2.5 first:pt-0 last:pb-0',
        className,
      )}
      {...props}
    />
  )
}

export function KeyValueLabel({ className, style, ...props }: React.ComponentProps<'dt'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <dt
      data-slot="key-value-label"
      className={cn(
        'shrink-0 whitespace-nowrap text-[13px] font-medium',
        !isTinted && 'text-glaze-n600',
        className,
      )}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

export interface KeyValueValueProps extends React.ComponentProps<'dd'> {
  /** When passed, a copy button is shown on the right */
  copyValue?: string
  /** Uses a monospace font */
  mono?: boolean
}

export function KeyValueValue({
  copyValue,
  mono = false,
  className,
  children,
  ...props
}: KeyValueValueProps) {
  return (
    <dd
      data-slot="key-value-value"
      className={cn(
        'm-0 flex min-w-0 items-center justify-end gap-1.5 text-right font-medium',
        mono && 'font-glaze-mono text-[13px]',
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {copyValue !== undefined && (
        <CopyButton
          value={copyValue}
          size="icon"
          variant="ghost"
          className="h-7 w-7 shrink-0 text-glaze-n500 hover:text-glaze-n900"
        />
      )}
    </dd>
  )
}

export interface KeyValueSecretProps extends Omit<React.ComponentProps<'dd'>, 'children'> {
  /** Full secret value */
  value: string
  /** Length of the plaintext prefix kept visible */
  visiblePrefix?: number
  /** Allows copying */
  copyable?: boolean
}

/** Masked secret value with a show/hide toggle and copy button. */
export function KeyValueSecret({
  value,
  visiblePrefix = 8,
  copyable = true,
  className,
  ...props
}: KeyValueSecretProps) {
  const [revealed, setRevealed] = React.useState(false)
  const masked =
    value.length > visiblePrefix
      ? `${value.slice(0, visiblePrefix)}${'•'.repeat(Math.min(10, value.length - visiblePrefix))}`
      : '••••••••'

  return (
    <dd
      data-slot="key-value-secret"
      data-revealed={revealed ? '' : undefined}
      className={cn('m-0 flex min-w-0 items-center justify-end gap-1', className)}
      {...props}
    >
      <span className="truncate font-glaze-mono text-[13px] font-medium">
        {revealed ? value : masked}
      </span>
      <button
        type="button"
        aria-label={revealed ? '隐藏内容' : '显示内容'}
        onClick={() => setRevealed((v) => !v)}
        className={cn(
          'inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
          PRESS_CLASS,
        )}
      >
        {revealed ? <EyeSlash size={14} weight="bold" /> : <Eye size={14} weight="bold" />}
      </button>
      {copyable && (
        <CopyButton
          value={value}
          size="icon"
          variant="ghost"
          className="h-7 w-7 shrink-0 text-glaze-n500 hover:text-glaze-n900"
        />
      )}
    </dd>
  )
}
```
