# HoldButton

> Press-and-hold confirmation button to guard destructive actions.

- Install: `npx shadcn@latest add @glaze/hold-button`
- Import from: `@/components/ui/hold-button`
- Exports: `HoldButton`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hold-button.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hold-button-demo.json

## Usage

```tsx
import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <HoldButton variant="danger" duration={900} onConfirm={() => console.log('confirmed')}>
      Hold to destroy node
    </HoldButton>
  )
}
```

## Examples

### Variants and sizes

variant accepts primary, danger, or secondary; size accepts sm, md, or lg.

```tsx
import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="primary" size="sm">Hold to publish</HoldButton>
      <HoldButton variant="danger" size="md">Hold to clear cache</HoldButton>
      <HoldButton variant="secondary" size="lg">Hold to fail over</HoldButton>
    </div>
  )
}
```

### Duration, progress labels, and disabled

Pass a function as children to return the text for each status; undefined keeps the default. duration sets the hold time in milliseconds.

```tsx
import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="danger" duration={1500}>
        {(status) =>
          status === 'holding' ? 'Hold for 1.5 s…' : status === 'confirmed' ? 'Node released' : 'Hold to release instance'
        }
      </HoldButton>
      <HoldButton variant="primary" disabled>
        No permission
      </HoldButton>
    </div>
  )
}
```

## When to Use & Alternatives

- High-risk or irreversible actions (purge environment, rollback production, revoke keys) with press-and-hold confirmation
- Replaces a confirmation modal when you want to avoid interrupting flow

| Alternative | When to Choose It Instead |
| --- | --- |
| [AlertDialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md) | When consequences require explanation or typing a confirmation phrase |
| [SwipeToConfirm](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/swipe-to-confirm.md) | Payments, transfers, and similar actions on phones |
| [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md) | Standard reversible actions |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Hold to confirm. Release early, move focus away or press Esc to cancel |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### HoldButton

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'onClick' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration?` | `number` | `1000` | Hold duration (ms) |
| `onConfirm?` | `() => void` | — | Fired when the hold completes |
| `children?` | `React.ReactNode \| ((status: HoldButtonStatus) => React.ReactNode)` | — | Content at rest, or a function that gets the status and returns the content; `undefined` keeps the default |
| `variant?` | `HoldButtonVariant` | `'danger'` | Color of the button and its hold fill |
| `size?` | `HoldButtonSize` | `'md'` | Height and padding of the button |

### Types

- `HoldButtonVariant` = `'primary' \| 'danger' \| 'secondary'`
- `HoldButtonSize` = `'sm' \| 'md' \| 'lg'`
- `HoldButtonStatus` = `'idle' \| 'holding' \| 'confirmed'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-holding` | Present while holding to charge confirmation |
| `data-confirmed` | Present once confirmation triggers |

### CSS Variables

- `--glaze-dur-fast`
