# CopyButton

> Button that copies text and shows whether the copy worked.

- Install: `npx shadcn@latest add @glaze/copy-button`
- Import from: `@/components/ui/copy-button`
- Exports: `writeToClipboard`, `useCopyToClipboard`, `CopyButton`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/copy-button.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/copy-button-demo.json

## Usage

```tsx
import { CopyIcon } from '@phosphor-icons/react'
import { CopyButton } from '@/components/ui/copy-button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="pnpm dlx shadcn@latest add @glaze/copy-button" />
      <CopyButton value="glaze_live_9f2a8c" variant="primary">
        <CopyIcon size={14} weight="bold" />
        Copy key
      </CopyButton>
      <CopyButton value="https://glaze.dev" size="icon" variant="soft" />
    </div>
  )
}
```

## Examples

### Copy field with InputGroup

```tsx
import { CopyButton } from '@/components/ui/copy-button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <InputGroup className="max-w-md pe-1.5">
      <InputGroupInput aria-label="Webhook URL" readOnly value="https://api.example.com/webhooks/v1/orders" />
      <InputGroupAddon align="inline-end">
        <CopyButton value="https://api.example.com/webhooks/v1/orders" size="sm" />
      </InputGroupAddon>
    </InputGroup>
  )
}
```

### Custom feedback and useCopyToClipboard

Pass a function as children to return the content for each status; undefined keeps the default. Custom elements can call useCopyToClipboard directly.

```tsx
import * as React from 'react'
import { CheckIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CopyButton, useCopyToClipboard } from '@/components/ui/copy-button'

export function Example() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const { copied, copy } = useCopyToClipboard({ timeout: 2400 })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton value="https://docs.example.com/invite/9f2a" timeout={2400} onCopied={setLastCopied}>
        {(status) =>
          status === 'idle' ? (
            <>
              <LinkSimpleIcon size={14} weight="bold" />
              Copy invite link
            </>
          ) : status === 'copied' ? (
            <>
              <CheckIcon size={14} weight="bold" />
              Link copied
            </>
          ) : undefined
        }
      </CopyButton>
      <Button size="sm" variant="soft" onClick={() => void copy('cn-sh-cluster-01')}>
        {copied ? 'Copied cluster ID' : 'Copy cluster ID with hook'}
      </Button>
      {lastCopied && <span className="text-xs text-glaze-n600">{lastCopied}</span>}
    </div>
  )
}
```

### Async value and copy failure

Pass a function as value to fetch the text on click, with a spinner when it takes a while. If fetching or writing to the clipboard fails, the button shows the failure and onCopyError is called.

```tsx
import { CopyIcon } from '@phosphor-icons/react'
import { CopyButton } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CopyButton
      value={async () => {
        const res = await fetch('/api/tokens', { method: 'POST' })
        if (!res.ok) throw new Error('Token request failed')
        return (await res.json()).token
      }}
      onCopyError={(error) =>
        toast({
          title: 'Couldn’t copy the token',
          description: error instanceof Error ? error.message : undefined,
          status: 'error',
        })
      }
    >
      <CopyIcon size={14} weight="bold" />
      Copy temp token
    </CopyButton>
  )
}
```

## When to Use & Alternatives

- Copy code, tokens, invite links, or IDs with automatic copied or failed feedback
- Text that has to be fetched from the server on click (pass an async function as value)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md) | General non-copy actions |
| [KeyValueList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md) | Displaying and copying multiple key-value fields together |

## API Reference

### writeToClipboard

No props.

### useCopyToClipboard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `timeout?` | `number` | `1600` | How long `copied` / `failed` lasts before going back to `idle` (ms) |

### CopyButton

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md). Narrowed as `Omit<ButtonProps, 'value' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CopySource` | — | Text to copy, or a function that returns it (sync or async) when clicked |
| `children?` | `React.ReactNode \| ((status: CopyButtonStatus) => React.ReactNode)` | — | Content at rest, or a function that gets the status and returns the content; `undefined` keeps the default |
| `timeout?` | `number` | `1600` | How long the copied or failed state lasts (ms) |
| `onCopied?` | `(text: string) => void` | — | Called after the text has been written to the clipboard |
| `onCopyError?` | `(error: unknown) => void` | — | Called when resolving `value` or writing to the clipboard fails |

### Types

- `CopySource` = `string \| (() => string \| Promise<string>)` — Text to copy, or a function that returns it (sync or async) when the copy starts.
- `CopyStatus` = `'idle' \| 'copying' \| 'copied' \| 'failed'`
- `CopyButtonStatus` = `Exclude<CopyStatus, 'copying'>` — What the button shows: while copying it keeps the resting content, under a spinner if the copy is slow.
- `CopyResult` = `{ ok: true; text: string } \| { ok: false; error: unknown }`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Copy state (idle | copying | copied | failed) |

### CSS Variables

- `--glaze-dur-fast`
