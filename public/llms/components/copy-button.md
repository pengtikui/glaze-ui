# CopyButton

> Button that copies text to the clipboard with confirmation feedback.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/copy-button
```

- **Registry JSON**: `/r/copy-button.json`
- **Import Path**: `@/components/ui/copy-button`
- **Exports**: `useCopyToClipboard`, `CopyButton`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`

## When to Use & Alternatives

- Copy code, tokens, invite links, or IDs with automatic copied-state feedback

| Alternative | When to Choose It Instead |
| --- | --- |
| [Button](/llms/components/button.md) | General non-copy actions |
| [KeyValueList](/llms/components/key-value-list.md) | Displaying and copying multiple key-value fields together |

## API Reference

### useCopyToClipboard

Inherits standard Base UI / HTML element props.

### CopyButton

Extends: `Omit<ButtonProps, 'value' | 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Text to copy to the clipboard |
| `label?` | `React.ReactNode` | `'复制'` | Default button label (text is hidden when size="icon") |
| `copiedLabel?` | `React.ReactNode` | `'已复制'` | Label after a successful copy |
| `timeout?` | `number` | `1600` | How long the copied state lasts (ms) |
| `icon?` | `React.ReactNode` | — | Custom icon before copying |
| `onCopied?` | `(value: string) => void` | — | Called after a successful copy |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-copied` | Present briefly after copying succeeds |

### CSS Variables

- `--glaze-dur-fast`

## Source Code

```tsx
import * as React from 'react'
import { Check, Copy } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'

async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below when Permissions API or insecure context blocks clipboard
    }
  }
  if (typeof document === 'undefined') return false
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function useCopyToClipboard(timeout = 1600) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const copy = React.useCallback(
    async (text: string) => {
      await writeClipboardText(text)
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setCopied(false)
        timerRef.current = null
      }, timeout)
    },
    [timeout],
  )

  return { copied, copy }
}

export interface CopyButtonProps extends Omit<ButtonProps, 'value' | 'children'> {
  /** Text to copy to the clipboard */
  value: string
  /** Default button label (text is hidden when size="icon") */
  label?: React.ReactNode
  /** Label after a successful copy */
  copiedLabel?: React.ReactNode
  /** How long the copied state lasts (ms) */
  timeout?: number
  /** Custom icon before copying */
  icon?: React.ReactNode
  /** Called after a successful copy */
  onCopied?: (value: string) => void
}

export function CopyButton({
  value,
  label = '复制',
  copiedLabel = '已复制',
  timeout = 1600,
  icon,
  onCopied,
  variant = 'secondary',
  size = 'sm',
  onClick,
  className,
  'aria-label': ariaLabel,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard(timeout)
  const isIconOnly = size === 'icon'
  const iconSize = size === 'lg' ? 16 : 14

  return (
    <Button
      data-slot="copy-button"
      data-copied={copied ? '' : undefined}
      variant={variant}
      size={size}
      aria-label={ariaLabel ?? (isIconOnly ? (copied ? '已复制' : '复制') : undefined)}
      onClick={(e) => {
        void copy(value)
        onCopied?.(value)
        onClick?.(e)
      }}
      className={cn(className)}
      {...props}
    >
      {copied ? (
        <Check size={iconSize} weight="bold" />
      ) : (
        (icon ?? <Copy size={iconSize} weight="bold" />)
      )}
      {!isIconOnly && <span>{copied ? copiedLabel : label}</span>}
    </Button>
  )
}
```
