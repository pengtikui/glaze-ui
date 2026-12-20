# CopyButton (复制按钮)

> 点击复制文本并显示已复制反馈。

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

- 复制代码、Token、邀请链接或单条 ID，自动切换已复制状态

| Alternative | When to Choose It Instead |
| --- | --- |
| [Button (按钮)](/llms/components/button.md) | 非复制类动作 |
| [KeyValueList (属性列表)](/llms/components/key-value-list.md) | 多组属性都需要展示并复制 |

## API Reference

### useCopyToClipboard

Inherits standard Base UI / HTML element props.

### CopyButton

Extends: `Omit<ButtonProps, 'value' | 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | 要复制到剪贴板的文本 |
| `label?` | `React.ReactNode` | `'复制'` | 默认按钮文案（size="icon" 时自动隐藏文字） |
| `copiedLabel?` | `React.ReactNode` | `'已复制'` | 复制成功后的文案 |
| `timeout?` | `number` | `1600` | 复制状态的保持时长（毫秒） |
| `icon?` | `React.ReactNode` | — | 自定义复制前图标 |
| `onCopied?` | `(value: string) => void` | — | 复制成功后回调 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-copied` | 刚刚完成复制时添加 |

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
  /** 要复制到剪贴板的文本 */
  value: string
  /** 默认按钮文案（size="icon" 时自动隐藏文字） */
  label?: React.ReactNode
  /** 复制成功后的文案 */
  copiedLabel?: React.ReactNode
  /** 复制状态的保持时长（毫秒） */
  timeout?: number
  /** 自定义复制前图标 */
  icon?: React.ReactNode
  /** 复制成功后回调 */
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
