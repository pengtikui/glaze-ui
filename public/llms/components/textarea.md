# Textarea (多行输入框)

> 多行文本输入框。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/textarea
```

- **Registry JSON**: `/r/textarea.json`
- **Import Path**: `@/components/ui/textarea`
- **Exports**: `Textarea`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## API Reference

### Textarea

Extends: `React.ComponentProps<'textarea'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { BOX_CONTROL, CONTROL_SOFT, CONTROL_WHITE } from '@/lib/motion'

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: 'soft' | 'white'
}

export function Textarea({ surface = 'soft', className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'min-h-24 w-full resize-y px-4 py-3 text-[14px] text-glaze-n900 placeholder:text-glaze-n500',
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
