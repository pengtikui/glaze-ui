# Alert

> Inline status banner supporting 5 semantic states and action buttons.

- Install: `npx shadcn@latest add @glaze/alert`
- Import from: `@/components/ui/alert`
- Exports: `Alert`, `AlertIcon`, `AlertContent`, `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertClose`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/alert.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/alert-demo.json

## Usage

```tsx
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <Alert status="info">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>New version ready</AlertTitle>
        <AlertDescription>Refresh the page to use the v2.4 incremental sync engine.</AlertDescription>
      </AlertContent>
    </Alert>
  )
}
```

## Examples

### With actions and close

```tsx
import { Alert, AlertAction, AlertClose, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <Alert status="warning">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>SSL certificate expires in 7 days</AlertTitle>
        <AlertDescription>Check auto-renewal soon.</AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="soft" hue="peach">Renew</Button>
      </AlertAction>
      <AlertClose onClick={() => {}} />
    </Alert>
  )
}
```

### Tinted fill, disabled status, and custom hue

variant="tinted" strengthens the background; supports status="disabled", hue overrides, and custom AlertIcon.

```tsx
import { LightningIcon } from '@phosphor-icons/react'
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Alert status="normal" variant="tinted">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Canary traffic at 100%</AlertTitle>
          <AlertDescription>0% error rate over the last 30 min.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert status="disabled">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Scheduled archive job paused</AlertTitle>
        </AlertContent>
      </Alert>
      <Alert hue="accent" variant="tinted">
        <AlertIcon><LightningIcon size={16} weight="duotone" /></AlertIcon>
        <AlertContent>
          <AlertTitle>Edge acceleration enabled</AlertTitle>
        </AlertContent>
      </Alert>
    </div>
  )
}
```

## When to Use & Alternatives

- Persistent banners for system notices, quota warnings, validation summaries, or upgrade prompts

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md) | Brief floating action feedback that does not occupy layout space |
| [StatusPill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md) | Compact inline one-word status badge |
| [EmptyState](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md) | Full-area placeholder when no data exists |

## API Reference

### Alert

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | `'info'` | Semantic status; sets the default color and icon |
| `hue?` | `Hue` | — | Overrides the default color |
| `variant?` | `AlertVariant` | `'soft'` | Surface strength: soft light pastel background, tinted slightly deeper pastel background |

### AlertIcon

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AlertContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertDescription

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertAction

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertClose

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

**`AlertContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `status` | `Status` | Yes |
| `hue` | `Hue` | No |

- `AlertVariant` = `'soft' \| 'tinted'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Semantic status (normal | warning | error | info | disabled) |
| `data-variant` | Surface intensity (soft | tinted) |

### CSS Variables

- `--radius-inner`
