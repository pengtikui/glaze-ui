# PreviewCard

> Hover-triggered preview card for links.

- Install: `npx shadcn@latest add @glaze/preview-card`
- Import from: `@/components/ui/preview-card`
- Exports: `PreviewCard`, `PreviewCardTrigger`, `PreviewCardContent`
- Built on: `@base-ui/react/preview-card` ([Base UI docs](https://base-ui.com/react/components/preview-card.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/preview-card.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/preview-card-demo.json

## Usage

```tsx
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">order-service</a>} />
      <PreviewCardContent>
        <div className="flex flex-col gap-1.5">
          <span className="font-semibold">Order service</span>
          <p className="text-sm text-glaze-n700">Handles checkout, payment callbacks, and refunds. Owned by the Payments team.</p>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}
```

## Examples

### Profile and metric cards

```tsx
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">@Lucas Lin</a>} />
      <PreviewCardContent side="bottom">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Avatar><AvatarFallback>L</AvatarFallback></Avatar>
            <div>
              <div className="font-semibold">Lucas Lin</div>
              <div className="text-xs text-glaze-n600">Frontend engineer</div>
            </div>
          </div>
          <StatusPill status="normal" size="sm">Online</StatusPill>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}
```

### Placements

```tsx
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <div className="flex gap-3">
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">Top</a>} />
        <PreviewCardContent side="top">side="top"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">Right</a>} />
        <PreviewCardContent side="right">side="right"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">Bottom</a>} />
        <PreviewCardContent side="bottom">side="bottom"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">Left</a>} />
        <PreviewCardContent side="left">side="left"</PreviewCardContent>
      </PreviewCard>
    </div>
  )
}
```

### Delay and alignment

delay and closeDelay on PreviewCardTrigger tune hover timing, and align controls panel alignment.

```tsx
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger delay={0} closeDelay={300} render={<a href="#">order-api-v2</a>} />
      <PreviewCardContent side="bottom" align="start" sideOffset={10}>
        0ms to open · closes 300ms after leaving
      </PreviewCardContent>
    </PreviewCard>
  )
}
```

## When to Use & Alternatives

- Read-only summary card shown when hovering or focusing links, usernames, or ticket IDs

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | Click-opened floating panels containing buttons or forms |
| [Tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md) | Single-line plain text explanation |
| [Lightbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/lightbox.md) | Viewing the full image on click |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | Dismiss the hover preview card |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### PreviewCard

Also takes the props of [Base UI PreviewCard.Root](https://base-ui.com/react/components/preview-card.md).

### PreviewCardTrigger

Also takes the props of [Base UI PreviewCard.Trigger](https://base-ui.com/react/components/preview-card.md).

### PreviewCardContent

Also takes the props of [Base UI PreviewCard.Popup](https://base-ui.com/react/components/preview-card.md), `PreviewCardPositioner` (this page). Narrowed as `React.ComponentProps<typeof BasePreviewCard.Popup>, Pick< PreviewCardPositionerProps, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' \| 'collisionPadding' \| 'sticky' >`.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the preview card is open |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--transform-origin`
