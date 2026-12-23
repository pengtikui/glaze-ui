# Textarea

> Multi-line text input field.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/textarea
```

- **Registry JSON**: `/r/textarea.json`
- **Import Path**: `@/components/ui/textarea`
- **Exports**: `Textarea`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Multi-line descriptions, comments, reasons, or long-form text fields

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input](/llms/components/input.md) | Single-line text entry |
| [AiPromptInput](/llms/components/ai-prompt-input.md) | Composite AI chat composer with attachments, mode switches, and send button |
| [TriggerMenu](/llms/components/trigger-menu.md) | Suggestions should open when @, #, or / is typed |

## API Reference

### Textarea

Extends: `React.ComponentProps<'textarea'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { BOX_CONTROL, CONTROL_SOFT, CONTROL_WHITE } from '@/lib/motion'

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

/** Grows with its text up to 320px, then scrolls. `rows` sets the starting height; override the limits with `min-h-*` / `max-h-*`. */
export function Textarea({ surface = 'soft', rows, className, style, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      rows={rows}
      style={{ '--textarea-rows': rows, ...style } as React.CSSProperties}
      className={cn(
        'max-h-80 min-h-[max(6rem,calc(var(--textarea-rows,3)*1lh+1.5rem))] field-sizing-content w-full resize-y px-4 py-3 text-sm text-glaze-n900 placeholder:text-glaze-n500',
        BOX_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'aria-invalid:ring-2 aria-invalid:ring-inset aria-invalid:ring-glaze-coral-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
```
