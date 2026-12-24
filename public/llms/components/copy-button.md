# CopyButton

> Button that copies text and shows whether the copy worked.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/copy-button
```

- **Registry JSON**: `/r/copy-button.json`
- **Import Path**: `@/components/ui/copy-button`
- **Exports**: `writeToClipboard`, `useCopyToClipboard`, `CopyButton`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`

## When to Use & Alternatives

- Copy code, tokens, invite links, or IDs with automatic copied or failed feedback
- Text that has to be fetched from the server on click (pass an async function as value)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Button](/llms/components/button.md) | General non-copy actions |
| [KeyValueList](/llms/components/key-value-list.md) | Displaying and copying multiple key-value fields together |

## API Reference

### writeToClipboard

Inherits standard Base UI / HTML element props.

### useCopyToClipboard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `timeout?` | `number` | `1600` | How long `copied` / `failed` lasts before going back to `idle` (ms) |

### CopyButton

Extends: `Omit<ButtonProps, 'value' | 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CopySource` | — | Text to copy, or a function that returns it (sync or async) when clicked |
| `label?` | `React.ReactNode` | `'复制'` | Default button label (with size="icon" it is only the accessible name) |
| `copiedLabel?` | `React.ReactNode` | `'已复制'` | Label after a successful copy |
| `failedLabel?` | `React.ReactNode` | `'复制失败'` | Label after a failed copy |
| `timeout?` | `number` | `1600` | How long the copied or failed state lasts (ms) |
| `icon?` | `React.ReactNode` | — | Custom icon in the idle state |
| `onCopied?` | `(text: string) => void` | — | Called after the text has been written to the clipboard |
| `onCopyError?` | `(error: unknown) => void` | — | Called when resolving `value` or writing to the clipboard fails |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | Copy state (idle | copying | copied | failed) |

### CSS Variables

- `--glaze-dur-fast`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Check, CircleNotch, Copy, WarningCircle } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'

/** Text to copy, or a function that returns it (sync or async) when the copy starts. */
export type CopySource = string | (() => string | Promise<string>)

export type CopyStatus = 'idle' | 'copying' | 'copied' | 'failed'

export interface CopyButtonProps extends Omit<ButtonProps, 'value' | 'children'> {
  /** Text to copy, or a function that returns it (sync or async) when clicked */
  value: CopySource
  /** Default button label (with size="icon" it is only the accessible name) */
  label?: React.ReactNode
  /** Label after a successful copy */
  copiedLabel?: React.ReactNode
  /** Label after a failed copy */
  failedLabel?: React.ReactNode
  /** How long the copied or failed state lasts (ms) */
  timeout?: number
  /** Custom icon in the idle state */
  icon?: React.ReactNode
  /** Called after the text has been written to the clipboard */
  onCopied?: (text: string) => void
  /** Called when resolving `value` or writing to the clipboard fails */
  onCopyError?: (error: unknown) => void
}

function copyWithExecCommand(text: string): boolean {
  if (typeof document === 'undefined') return false
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  try {
    textarea.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    document.body.removeChild(textarea)
  }
}

async function writeText(text: string): Promise<void> {
  let clipboardError: unknown
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch (error) {
      // Permissions policy or an insecure context; try the legacy path below.
      clipboardError = error
    }
  }
  if (copyWithExecCommand(text)) return
  throw clipboardError ?? new Error('Clipboard is not available')
}

/**
 * Writes `source` to the clipboard and resolves with the copied text.
 * Rejects when the source function throws or the browser refuses the write.
 */
export async function writeToClipboard(source: CopySource): Promise<string> {
  const result = typeof source === 'function' ? source() : source
  if (typeof result === 'string') {
    await writeText(result)
    return result
  }

  // Async source: settle it once so a rejection is reported as the source's own error.
  const settled = result.then(
    (text) => ({ ok: true as const, text }),
    (error: unknown) => ({ ok: false as const, error }),
  )
  // Safari drops the click's user activation across `await`, so hand the pending text
  // to ClipboardItem, which keeps the write attached to the click.
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.write &&
    typeof ClipboardItem !== 'undefined'
  ) {
    try {
      const blob = settled.then((s) => {
        if (!s.ok) throw s.error
        return new Blob([s.text], { type: 'text/plain' })
      })
      // The browser may give up on the item before reading it; the failure is handled below.
      blob.catch(() => {})
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })])
      const s = await settled
      if (s.ok) return s.text
    } catch {
      // Fall through: report the source error, or retry with writeText.
    }
  }
  const s = await settled
  if (!s.ok) throw s.error
  await writeText(s.text)
  return s.text
}

export interface UseCopyToClipboardOptions {
  /** How long `copied` / `failed` lasts before going back to `idle` (ms) */
  timeout?: number
}

export type CopyResult = { ok: true; text: string } | { ok: false; error: unknown }

/**
 * Copy state for custom triggers. `copy` never throws: it resolves with
 * `{ ok: true, text }` or `{ ok: false, error }`, and the error is also kept in `error`.
 */
export function useCopyToClipboard({ timeout = 1600 }: UseCopyToClipboardOptions = {}) {
  const [status, setStatus] = React.useState<CopyStatus>('idle')
  const [error, setError] = React.useState<unknown>(null)
  const timerRef = React.useRef<number | null>(null)
  const runRef = React.useRef(0)

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  React.useEffect(() => clearTimer, [clearTimer])

  const reset = React.useCallback(() => {
    runRef.current += 1
    clearTimer()
    setStatus('idle')
    setError(null)
  }, [clearTimer])

  const copy = React.useCallback(
    async (source: CopySource): Promise<CopyResult> => {
      const run = ++runRef.current
      clearTimer()
      setStatus('copying')
      setError(null)

      let result: CopyResult
      try {
        result = { ok: true, text: await writeToClipboard(source) }
      } catch (err) {
        result = { ok: false, error: err ?? new Error('Copy failed') }
      }

      // A newer copy or a reset took over while this one was pending.
      if (run !== runRef.current) return result
      setStatus(result.ok ? 'copied' : 'failed')
      setError(result.ok ? null : result.error)
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null
        setStatus('idle')
        setError(null)
      }, timeout)
      return result
    },
    [clearTimer, timeout],
  )

  return {
    status,
    copied: status === 'copied',
    failed: status === 'failed',
    error,
    copy,
    reset,
  }
}

export function CopyButton({
  value,
  label = '复制',
  copiedLabel = '已复制',
  failedLabel = '复制失败',
  timeout = 1600,
  icon,
  onCopied,
  onCopyError,
  variant = 'secondary',
  size = 'sm',
  className,
  'aria-label': ariaLabel,
  ...props
}: CopyButtonProps) {
  const { status, copy } = useCopyToClipboard({ timeout })
  const isIconOnly = size === 'icon'
  const iconSize = size === 'lg' ? 16 : 14

  const statusIcon =
    status === 'copying' ? (
      <CircleNotch size={iconSize} weight="bold" className="animate-spin" />
    ) : status === 'copied' ? (
      <Check size={iconSize} weight="bold" />
    ) : status === 'failed' ? (
      <WarningCircle size={iconSize} weight="bold" />
    ) : (
      (icon ?? <Copy size={iconSize} weight="bold" />)
    )

  const text = status === 'copied' ? copiedLabel : status === 'failed' ? failedLabel : label
  // An icon button shows no text, so its label becomes the accessible name
  const iconAriaLabel =
    typeof text === 'string'
      ? text
      : status === 'copied'
        ? '已复制'
        : status === 'failed'
          ? '复制失败'
          : '复制'

  return (
    <Button
      data-slot="copy-button"
      data-status={status}
      variant={variant}
      size={size}
      aria-label={ariaLabel ?? (isIconOnly ? iconAriaLabel : undefined)}
      aria-busy={status === 'copying' || undefined}
      className={cn(className)}
      {...mergeProps<typeof Button>(
        {
          async onClick() {
            if (status === 'copying') return
            const result = await copy(value)
            if (result.ok) onCopied?.(result.text)
            else onCopyError?.(result.error)
          },
        },
        props,
      )}
    >
      {statusIcon}
      {!isIconOnly && <span aria-live="polite">{text}</span>}
    </Button>
  )
}
```
