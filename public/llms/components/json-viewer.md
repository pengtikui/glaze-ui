# JsonViewer

> Structured JSON viewer with syntax coloring, collapse counts, and JSONPath copy.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/json-viewer
```

- **Registry JSON**: `/r/json-viewer.json`
- **Import Path**: `@/components/ui/json-viewer`
- **Exports**: `JsonViewer`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/copy-button`, `@glaze/style`

## When to Use & Alternatives

- Inspecting webhook payloads, API responses, debug panels, or raw tool-call arguments
- Collapsible tree nodes with one-click JSONPath copy

| Alternative | When to Choose It Instead |
| --- | --- |
| [KeyValueList](/llms/components/key-value-list.md) | Flat, user-facing property lists |
| [AiCodeBlock](/llms/components/ai-code-block.md) | Full source code snippets or CLI output |

## API Reference

### JsonViewer

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `unknown` | — | Any JSON data to display |
| `defaultExpandDepth?` | `number` | `2` | Default expanded depth |
| `rootName?` | `string` | — | Root node name (no key shown when omitted) |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Surface: soft light gray block, white plain white block |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-surface` | Surface background (soft | white) |

## Source Code

```tsx
import * as React from 'react'
import { CaretRight, Check, Copy, WarningCircle } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useCopyToClipboard } from '@/components/ui/copy-button'

export interface JsonViewerProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Any JSON data to display */
  data: unknown
  /** Default expanded depth */
  defaultExpandDepth?: number
  /** Root node name (no key shown when omitted) */
  rootName?: string
  /** Surface: soft light gray block, white plain white block */
  surface?: 'soft' | 'white'
}

function isObjectLike(v: unknown): v is Record<string, unknown> | unknown[] {
  return typeof v === 'object' && v !== null
}

function JsonNode({
  name,
  value,
  path,
  depth,
  defaultExpandDepth,
}: {
  name?: string
  value: unknown
  path: string
  depth: number
  defaultExpandDepth: number
}) {
  const [open, setOpen] = React.useState(depth < defaultExpandDepth)
  const { copied, failed, copy } = useCopyToClipboard({ timeout: 1200 })

  const copyPath = (e: React.MouseEvent) => {
    e.stopPropagation()
    void copy(path)
  }

  if (!isObjectLike(value)) {
    let rendered: React.ReactNode
    if (typeof value === 'string') {
      rendered = <span className="text-glaze-mint-700">&quot;{value}&quot;</span>
    } else if (typeof value === 'number') {
      rendered = <span className="text-glaze-accent-700">{value}</span>
    } else if (typeof value === 'boolean') {
      rendered = <span className="text-glaze-peach-700">{String(value)}</span>
    } else if (value === null) {
      rendered = <span className="text-glaze-coral-700">null</span>
    } else {
      rendered = <span className="text-glaze-n500">{String(value)}</span>
    }

    return (
      <div
        className="group flex items-start gap-1.5 rounded-[6px] px-1.5 py-0.5 hover:bg-glaze-n50/80"
        style={{ paddingLeft: 6 + depth * 14 }}
      >
        <span className="w-3 shrink-0" />
        {name !== undefined && (
          <span className="shrink-0 text-glaze-sky-900">
            {name}
            <span className="text-glaze-n500">:</span>
          </span>
        )}
        <span className="min-w-0 break-all">{rendered}</span>
        <button
          type="button"
          title={`复制路径 ${path}`}
          aria-label={`复制路径 ${path}`}
          onClick={copyPath}
          className="ml-auto inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 opacity-0 transition-opacity hover:bg-glaze-n100 hover:text-glaze-n900 group-hover:opacity-100"
        >
          {copied ? (
            <Check size={11} weight="bold" />
          ) : failed ? (
            <WarningCircle size={11} weight="bold" />
          ) : (
            <Copy size={11} />
          )}
        </button>
      </div>
    )
  }

  const isArr = Array.isArray(value)
  const entries = isArr
    ? value.map((item, i) => [String(i), item] as const)
    : Object.entries(value)
  const openBracket = isArr ? '[' : '{'
  const closeBracket = isArr ? ']' : '}'

  return (
    <div className="flex flex-col">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((o) => !o)
          }
        }}
        style={{ paddingLeft: 6 + depth * 14 }}
        className="group flex cursor-pointer items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 select-none outline-none hover:bg-glaze-n50/80 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-accent-500"
      >
        <CaretRight
          size={12}
          weight="bold"
          className={cn(
            'w-3 shrink-0 text-glaze-n500 transition-transform duration-150',
            open && 'rotate-90',
          )}
        />
        {name !== undefined && (
          <span className="text-glaze-sky-900">
            {name}
            <span className="text-glaze-n500">:</span>
          </span>
        )}
        <span className="text-glaze-n600">{openBracket}</span>
        {!open && (
          <span className="rounded-full bg-glaze-n100 px-1.5 text-2xs text-glaze-n600">
            {entries.length} {isArr ? '项' : '键'}
          </span>
        )}
        {!open && <span className="text-glaze-n600">{closeBracket}</span>}
        <button
          type="button"
          title={`复制路径 ${path}`}
          aria-label={`复制路径 ${path}`}
          onClick={copyPath}
          className="ml-auto inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 opacity-0 transition-opacity hover:bg-glaze-n100 hover:text-glaze-n900 group-hover:opacity-100"
        >
          {copied ? (
            <Check size={11} weight="bold" />
          ) : failed ? (
            <WarningCircle size={11} weight="bold" />
          ) : (
            <Copy size={11} />
          )}
        </button>
      </div>

      {open && (
        <>
          {entries.map(([k, v]) => (
            <JsonNode
              key={k}
              name={isArr ? undefined : k}
              value={v}
              path={isArr ? `${path}[${k}]` : `${path}.${k}`}
              depth={depth + 1}
              defaultExpandDepth={defaultExpandDepth}
            />
          ))}
          <div className="px-1.5 py-0.5 text-glaze-n600" style={{ paddingLeft: 20 + depth * 14 }}>
            {closeBracket}
          </div>
        </>
      )}
    </div>
  )
}

export function JsonViewer({
  data,
  defaultExpandDepth = 2,
  rootName,
  surface = 'soft',
  className,
  ...props
}: JsonViewerProps) {
  return (
    <div
      data-slot="json-viewer"
      data-surface={surface}
      className={cn(
        'w-full overflow-x-auto rounded-item p-3 font-glaze-mono text-xs leading-relaxed',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25',
        className,
      )}
      {...props}
    >
      <JsonNode
        name={rootName}
        value={data}
        path="$"
        depth={0}
        defaultExpandDepth={defaultExpandDepth}
      />
    </div>
  )
}
```
