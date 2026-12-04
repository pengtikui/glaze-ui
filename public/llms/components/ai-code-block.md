# AiCodeBlock (AI 代码块与实时终端)

> 专为智能体输出设计的代码块（支持亮/暗双面、行号、Diff 增删高亮、自动换行与复制）及深色墨色实时终端 AiTerminal。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-code-block
```

- **Registry JSON**: `/r/ai-code-block.json`
- **Import Path**: `@/components/ui/ai-code-block`
- **Exports**: `AiCodeBlock`, `AiTerminal`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/status-pill`, `@glaze/style`

## API Reference

### AiCodeBlock

Extends: `React.HTMLAttributes<HTMLDivElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | — |
| `language?` | `string` | `'tsx'` | — |
| `filename?` | `string` | — | — |
| `showLineNumbers?` | `boolean` | `true` | — |
| `diff?` | `boolean` | `false` | Highlight +/- unified diff lines |
| `variant?` | `'light' \| 'dark'` | `'light'` | Surface variant: light (inside white/pastel card) or dark (ink terminal style) |
| `maxHeight?` | `number` | `360` | — |

### AiTerminal

Extends: `React.HTMLAttributes<HTMLDivElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `command?` | `string` | — | — |
| `output` | `string` | — | — |
| `status?` | `'running' \| 'success' \| 'error'` | `'success'` | — |
| `exitCode?` | `number` | — | — |
| `cwd?` | `string` | `'~/workspace/glaze-ui'` | — |
| `maxHeight?` | `number` | `260` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | 代码块表面模式（light | dark） |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Check, Code, Copy, TerminalWindow, TextAlignLeft } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiCodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
  /** Highlight +/- unified diff lines */
  diff?: boolean
  /** Surface variant: light (inside white/pastel card) or dark (ink terminal style) */
  variant?: 'light' | 'dark'
  maxHeight?: number
}

export function AiCodeBlock({
  code,
  language = 'tsx',
  filename,
  showLineNumbers = true,
  diff = false,
  variant = 'light',
  maxHeight = 360,
  className,
  ...props
}: AiCodeBlockProps) {
  const [copied, setCopied] = React.useState(false)
  const [wrap, setWrap] = React.useState(false)
  const lines = React.useMemo(() => code.replace(/\n$/, '').split('\n'), [code])

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const isDark = variant === 'dark'

  return (
    <div
      data-variant={variant}
      className={cn(
        'w-full overflow-hidden rounded-inner',
        isDark ? 'glaze-on-dark bg-glaze-ink text-white/95' : 'bg-glaze-n25 text-glaze-n900',
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-2 px-3.5 py-2',
          isDark ? 'border-b border-white/10' : 'border-b border-glaze-n100',
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Code size={14} weight="bold" className={isDark ? 'text-glaze-periwinkle-300' : 'text-glaze-periwinkle-700'} />
          <span
            className={cn(
              'truncate font-glaze-mono text-[12px] font-semibold',
              isDark ? 'text-glaze-n300' : 'text-glaze-n700',
            )}
          >
            {filename ?? language}
          </span>
          {filename && (
            <span
              className={cn(
                'rounded-full px-2 py-0.5 font-glaze-mono text-[10px] font-bold uppercase',
                isDark ? 'bg-white/10 text-glaze-periwinkle-300' : 'bg-glaze-n0 text-glaze-n600',
              )}
            >
              {language}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setWrap((w) => !w)}
            aria-label="切换自动换行"
            className={cn(
              'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[11px] font-semibold outline-none',
              PRESS_CLASS,
              isDark
                ? wrap
                  ? 'bg-white/20 text-white'
                  : 'text-glaze-n300 hover:bg-white/10'
                : wrap
                  ? 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900'
                  : 'text-glaze-n600 hover:bg-glaze-raised',
            )}
          >
            <TextAlignLeft size={12} weight="bold" />
            <span className="hidden sm:inline">{wrap ? '不换行' : '换行'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold outline-none',
              PRESS_CLASS,
              isDark
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n100',
            )}
          >
            {copied ? <Check size={12} weight="bold" /> : <Copy size={12} />}
            <span>{copied ? '已复制' : '复制'}</span>
          </button>
        </div>
      </div>

      <div
        className="overflow-auto px-3 py-3 font-glaze-mono text-[12.5px] leading-[1.6]"
        style={{ maxHeight }}
      >
        <div className={cn('min-w-max', wrap && 'min-w-0')}>
          {lines.map((line, i) => {
            const isAdd = diff && line.startsWith('+') && !line.startsWith('+++')
            const isDel = diff && line.startsWith('-') && !line.startsWith('---')
            return (
              <div
                key={i}
                className={cn(
                  'flex rounded-[6px] px-1.5',
                  wrap ? 'whitespace-pre-wrap break-all' : 'whitespace-pre',
                  isAdd && (isDark ? 'bg-glaze-mint-500/20 text-glaze-mint-300' : 'bg-glaze-mint-100 text-glaze-mint-900'),
                  isDel && (isDark ? 'bg-glaze-coral-500/20 text-glaze-coral-300' : 'bg-glaze-coral-100 text-glaze-coral-700'),
                )}
              >
                {showLineNumbers && (
                  <span
                    className={cn(
                      'mr-3 inline-block w-6 shrink-0 text-right text-[11px] select-none',
                      isDark ? 'text-white/30' : 'text-glaze-n500',
                    )}
                  >
                    {i + 1}
                  </span>
                )}
                <span className="flex-1">{line || ' '}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export interface AiTerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  command?: string
  output: string
  status?: 'running' | 'success' | 'error'
  exitCode?: number
  cwd?: string
  maxHeight?: number
}

export function AiTerminal({
  command,
  output,
  status = 'success',
  exitCode,
  cwd = '~/workspace/glaze-ui',
  maxHeight = 260,
  className,
  ...props
}: AiTerminalProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    const text = command ? `$ ${command}\n${output}` : output
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      className={cn('glaze-on-dark w-full overflow-hidden rounded-inner bg-glaze-ink text-white/95', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <TerminalWindow size={14} weight="duotone" className="shrink-0 text-glaze-aqua-300" />
          <span className="truncate font-glaze-mono text-[11.5px] font-semibold text-glaze-n300">
            {cwd}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {status === 'running' && <StatusPill status="info" label="运行中" size="sm" />}
          {status === 'success' && (
            <StatusPill
              status="normal"
              label={exitCode !== undefined ? `exit ${exitCode}` : '完成'}
              size="sm"
            />
          )}
          {status === 'error' && (
            <StatusPill
              status="error"
              label={exitCode !== undefined ? `exit ${exitCode}` : '失败'}
              size="sm"
            />
          )}
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              'inline-flex h-6 cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2 text-[11px] font-semibold text-white hover:bg-white/20',
              PRESS_CLASS,
            )}
          >
            {copied ? <Check size={11} weight="bold" /> : <Copy size={11} />}
            <span>{copied ? '已复制' : '复制'}</span>
          </button>
        </div>
      </div>

      <div
        className="overflow-auto px-3.5 py-3 font-glaze-mono text-[12px] leading-relaxed"
        style={{ maxHeight }}
      >
        {command && (
          <div className="mb-1.5 flex items-baseline gap-2 text-glaze-periwinkle-300">
            <span className="select-none text-glaze-aqua-300">$</span>
            <span className="font-semibold text-white">{command}</span>
          </div>
        )}
        <pre className="m-0 whitespace-pre-wrap text-glaze-n300">
          {output}
          {status === 'running' && (
            <span
              aria-hidden="true"
              className="animate-glaze-caret ml-1 inline-block h-3.5 w-1.5 bg-glaze-aqua-300 align-middle"
            />
          )}
        </pre>
      </div>
    </div>
  )
}
```
