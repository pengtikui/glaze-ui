# KeyValueList

> Key-value property list with copy and masked secrets that can load on demand.

- Install: `npx shadcn@latest add @glaze/key-value-list`
- Import from: `@/components/ui/key-value-list`
- Exports: `KeyValueList`, `KeyValueItem`, `KeyValueLabel`, `KeyValueValue`, `KeyValueSecret`, `KeyValueSecretError`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tile`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/key-value-list.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/key-value-list-demo.json

## Usage

```tsx
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueValue,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Webhook URL</KeyValueLabel>
        <KeyValueValue mono copyValue="https://api.example.com/hooks/orders">
          https://api.example.com/hooks/orders
        </KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>Signing secret</KeyValueLabel>
        <KeyValueSecret value="whsec_9f2a8c4e1b7d036a5c" />
      </KeyValueItem>
    </KeyValueList>
  )
}
```

## Examples

### Two-column grid layout

layout="grid" arranges items in two columns on desktop for compact parameter overviews.

```tsx
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <KeyValueList layout="grid">
      <KeyValueItem>
        <KeyValueLabel>Instance type</KeyValueLabel>
        <KeyValueValue>8C · 32 GB</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>Private IP</KeyValueLabel>
        <KeyValueValue mono copyValue="10.24.0.18">10.24.0.18</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>Status</KeyValueLabel>
        <KeyValueValue><StatusPill size="sm" status="normal">Running</StatusPill></KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>Expires</KeyValueLabel>
        <KeyValueValue>2027-06-30</KeyValueValue>
      </KeyValueItem>
    </KeyValueList>
  )
}
```

### Secret prefix and read-only masking

Adjust unmasked leading characters with visiblePrefix and hide the copy button with copyable={false}.

```tsx
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Access Token</KeyValueLabel>
        <KeyValueSecret value="sk_live_4e8f9a1c2d7b6031aa9f" visiblePrefix={12} />
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>Recovery code</KeyValueLabel>
        <KeyValueSecret value="RCV-9284-7710-3351" visiblePrefix={4} copyable={false} />
      </KeyValueItem>
    </KeyValueList>
  )
}
```

### Fetch the plaintext on reveal

Pass only maskedValue and loadValue: the plaintext is requested on the first reveal or copy, and can be retried after a failure. The failure message goes in KeyValueSecretError.

```tsx
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueSecretError,
} from '@/components/ui/key-value-list'

export function Example({ keyId, prefix }: { keyId: string; prefix: string }) {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>API key</KeyValueLabel>
        <KeyValueSecret
          maskedValue={`${prefix}••••••••`}
          loadValue={async () => {
            const res = await fetch(`/api/keys/${keyId}/secret`)
            if (!res.ok) throw new Error(String(res.status))
            return (await res.json()).secret
          }}
        >
          <KeyValueSecretError>Access denied</KeyValueSecretError>
        </KeyValueSecret>
      </KeyValueItem>
    </KeyValueList>
  )
}
```

### Tile adaptation

```tsx
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <KeyValueList>
        <KeyValueItem>
          <KeyValueLabel>Build</KeyValueLabel>
          <KeyValueValue mono>v2.14.3</KeyValueValue>
        </KeyValueItem>
        <KeyValueItem>
          <KeyValueLabel>Image digest</KeyValueLabel>
          <KeyValueValue mono>sha256:9f2a…c1</KeyValueValue>
        </KeyValueItem>
      </KeyValueList>
    </Tile>
  )
}
```

## When to Use & Alternatives

- Read-only property lists for object details, ticket metadata, environment configs, or secrets
- Built-in copy action and masked secret reveal (KeyValueSecret), with the plaintext fetched only when revealed

| Alternative | When to Choose It Instead |
| --- | --- |
| [Table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md) | Comparing multiple homogeneous records across rows and columns |
| [JsonViewer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/json-viewer.md) | Inspecting raw JSON payloads with arbitrary nesting depth |

## API Reference

### KeyValueList

Also takes the props of [`<dl>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout?` | `KeyValueLayout` | `'list'` | Layout: list separates rows, grid is a compact two-column layout |

### KeyValueItem

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### KeyValueLabel

Also takes the props of [`<dt>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dt).

### KeyValueValue

Also takes the props of [`<dd>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dd).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `copyValue?` | `string` | — | When passed, a copy button is shown on the right |
| `mono?` | `boolean` | `false` | Uses a monospace font |

### KeyValueSecret

Also takes the props of [`<dd>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dd). Narrowed as `Omit<React.ComponentProps<'dd'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Plaintext secret, when it is already on the client |
| `loadValue?` | `() => Promise<string>` | — | Loads the plaintext on the first reveal or copy; the result is kept until unmount |
| `maskedValue?` | `string` | — | Text shown while hidden; derived from `value` and `visiblePrefix` when omitted |
| `visiblePrefix?` | `number` | `8` | Length of the plaintext prefix kept visible when the mask is derived from `value` |
| `copyable?` | `boolean` | `true` | Allows copying |
| `revealed?` | `boolean` | — | Controlled shown state |
| `defaultRevealed?` | `boolean` | `false` | Initial shown state (uncontrolled) |
| `onRevealedChange?` | `(revealed: boolean, eventDetails: KeyValueSecretChangeEventDetails) => void` | — | Called when the shown state changes |
| `onLoadError?` | `(error: unknown) => void` | — | Called when `loadValue` rejects |
| `children?` | `React.ReactNode` | — | Shown in place of the value when loading fails; a `KeyValueSecretError` when omitted |

### KeyValueSecretError

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### Types

- `KeyValueLayout` = `'list' \| 'grid'`
- `KeyValueSecretChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-layout` | Layout mode (list | grid) |
| `data-revealed` | Present when a masked secret is revealed |
| `data-loading` | Present while a masked secret loads its plaintext |
| `data-error` | Present when loading a masked secret failed |
