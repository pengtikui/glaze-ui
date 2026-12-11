# AiCodeBlock (代码块与终端)

> AI 输出的代码块（支持 Diff）和终端。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-code-block
```

- **Registry JSON**: `/r/ai-code-block.json`
- **Import Path**: `@/components/ui/ai-code-block`
- **Exports**: `AiCodeBlock`, `AiCodeBlockHeader`, `AiCodeBlockTitle`, `AiCodeBlockActions`, `AiCodeBlockWrapButton`, `AiCodeBlockCopyButton`, `AiCodeBlockContent`, `AiTerminal`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/status-pill`, `@glaze/style`

## API Reference

### AiCodeBlock

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | — |
| `language?` | `string` | `'tsx'` | — |
| `showLineNumbers?` | `boolean` | `true` | — |
| `diff?` | `boolean` | `false` | 按统一 diff 格式给 +/- 行上色 |
| `variant?` | `'light' \| 'dark'` | `'light'` | light 放在白卡或柔彩卡里，dark 为深色终端风格 |

### AiCodeBlockHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiCodeBlockTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiCodeBlockActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiCodeBlockWrapButton

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### AiCodeBlockCopyButton

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### AiCodeBlockContent

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

Inherits standard Base UI / HTML element props.

### AiTerminal

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `command?` | `string` | — | — |
| `output` | `string` | — | — |
| `status?` | `'running' \| 'success' \| 'error'` | `'success'` | — |
| `exitCode?` | `number` | — | — |
| `cwd?` | `string` | `'~/projects/shop-web'` | 标题栏显示的工作目录 |

### Supporting Types

#### `AiCodeBlockContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `code` | `string` | Yes |
| `language` | `string` | Yes |
| `showLineNumbers` | `boolean` | Yes |
| `diff` | `boolean` | Yes |
| `isDark` | `boolean` | Yes |
| `wrap` | `boolean` | Yes |
| `setWrap` | `React.Dispatch<React.SetStateAction<boolean>>` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | 代码块底色（light | dark） |
| `data-status` | 终端运行状态（running | success | error） |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Check, Code, Copy, TerminalWindow, TextAlignLeft } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiCodeBlockProps extends React.ComponentProps<'div'> {
  code: string
  language?: string
  showLineNumbers?: boolean
  /** 按统一 diff 格式给 +/- 行上色 */
  diff?: boolean
  /** light 放在白卡或柔彩卡里，dark 为深色终端风格 */
  variant?: 'light' | 'dark'
}

interface AiCodeBlockContextValue {
  code: string
  language: string
  showLineNumbers: boolean
  diff: boolean
  isDark: boolean
  wrap: boolean
  setWrap: React.Dispatch<React.SetStateAction<boolean>>
}

const AiCodeBlockContext = React.createContext<AiCodeBlockContextValue>({
  code: '',
  language: 'tsx',
  showLineNumbers: true,
  diff: false,
  isDark: false,
  wrap: false,
  setWrap: () => {},
})

function useCopy(text: string) {
  const [copied, setCopied] = React.useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return [copied, copy] as const
}

export function AiCodeBlock({
  code,
  language = 'tsx',
  showLineNumbers = true,
  diff = false,
  variant = 'light',
  className,
  ...props
}: AiCodeBlockProps) {
  const [wrap, setWrap] = React.useState(false)
  const isDark = variant === 'dark'
  const value = React.useMemo(
    () => ({ code, language, showLineNumbers, diff, isDark, wrap, setWrap }),
    [code, language, showLineNumbers, diff, isDark, wrap],
  )

  return (
    <AiCodeBlockContext.Provider value={value}>
      <div
        data-slot="ai-code-block"
        data-variant={variant}
        className={cn(
          'flex w-full flex-col overflow-hidden rounded-inner',
          isDark ? 'glaze-on-dark bg-glaze-ink text-glaze-n0/95' : 'bg-glaze-n25 text-glaze-n900',
          className,
        )}
        {...props}
      />
    </AiCodeBlockContext.Provider>
  )
}

export function AiCodeBlockHeader({ className, ...props }: React.ComponentProps<'div'>) {
  const { isDark } = React.useContext(AiCodeBlockContext)
  return (
    <div
      data-slot="ai-code-block-header"
      className={cn(
        'flex shrink-0 items-center justify-between gap-2 border-b px-3.5 py-2',
        isDark ? 'border-glaze-n0/10' : 'border-glaze-n100',
        className,
      )}
      {...props}
    />
  )
}

/** 文件名；传了 children 时右侧再显示语言标签，不传时只显示语言。 */
export function AiCodeBlockTitle({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { language, isDark } = React.useContext(AiCodeBlockContext)
  return (
    <div
      data-slot="ai-code-block-title"
      className={cn('flex min-w-0 items-center gap-2', className)}
      {...props}
    >
      <Code
        size={14}
        weight="bold"
        className={isDark ? 'text-glaze-periwinkle-300' : 'text-glaze-periwinkle-700'}
      />
      <span
        className={cn(
          'truncate font-glaze-mono text-[12px] font-semibold',
          isDark ? 'text-glaze-n300' : 'text-glaze-n700',
        )}
      >
        {children ?? language}
      </span>
      {children && (
        <span
          className={cn(
            'rounded-full px-2 py-0.5 font-glaze-mono text-[10px] font-bold uppercase',
            isDark ? 'bg-glaze-n0/10 text-glaze-periwinkle-300' : 'bg-glaze-n0 text-glaze-n600',
          )}
        >
          {language}
        </span>
      )}
    </div>
  )
}

export function AiCodeBlockActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-code-block-actions"
      className={cn('flex shrink-0 items-center gap-1', className)}
      {...props}
    />
  )
}

/** 切换长行自动换行。 */
export function AiCodeBlockWrapButton({
  className,
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  const { isDark, wrap, setWrap } = React.useContext(AiCodeBlockContext)
  return (
    <button
      data-slot="ai-code-block-wrap-button"
      type="button"
      aria-label="切换自动换行"
      aria-pressed={wrap}
      onClick={(e) => {
        setWrap((w) => !w)
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[11px] font-semibold outline-none',
        PRESS_CLASS,
        isDark
          ? wrap
            ? 'bg-glaze-n0/20 text-glaze-n0'
            : 'text-glaze-n300 hover:bg-glaze-n0/10'
          : wrap
            ? 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900'
            : 'text-glaze-n600 hover:bg-glaze-raised',
        className,
      )}
      {...props}
    >
      <TextAlignLeft size={12} weight="bold" />
      <span className="hidden sm:inline">{wrap ? '不换行' : '换行'}</span>
    </button>
  )
}

export function AiCodeBlockCopyButton({
  className,
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  const { code, isDark } = React.useContext(AiCodeBlockContext)
  const [copied, copy] = useCopy(code)
  return (
    <button
      data-slot="ai-code-block-copy-button"
      type="button"
      onClick={(e) => {
        copy()
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold outline-none',
        PRESS_CLASS,
        isDark
          ? 'bg-glaze-n0/10 text-glaze-n0 hover:bg-glaze-n0/20'
          : 'bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n100',
        className,
      )}
      {...props}
    >
      {copied ? <Check size={12} weight="bold" /> : <Copy size={12} />}
      <span>{copied ? '已复制' : '复制'}</span>
    </button>
  )
}

/** 代码区，默认最高 360px，超出滚动；用 `className="max-h-…"` 改高度。 */
export function AiCodeBlockContent({
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children'>) {
  const { code, showLineNumbers, diff, isDark, wrap } = React.useContext(AiCodeBlockContext)
  const lines = React.useMemo(() => code.replace(/\n$/, '').split('\n'), [code])

  return (
    <div
      data-slot="ai-code-block-content"
      className={cn(
        'max-h-90 min-h-0 flex-1 overflow-auto px-3 py-3 font-glaze-mono text-[12.5px] leading-[1.6]',
        className,
      )}
      {...props}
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
                wrap ? 'break-all whitespace-pre-wrap' : 'whitespace-pre',
                isAdd &&
                  (isDark
                    ? 'bg-glaze-mint-500/20 text-glaze-mint-300'
                    : 'bg-glaze-mint-100 text-glaze-mint-900'),
                isDel &&
                  (isDark
                    ? 'bg-glaze-coral-500/20 text-glaze-coral-300'
                    : 'bg-glaze-coral-100 text-glaze-coral-700'),
              )}
            >
              {showLineNumbers && (
                <span
                  className={cn(
                    'mr-3 inline-block w-6 shrink-0 text-right text-[11px] select-none',
                    isDark ? 'text-glaze-n0/30' : 'text-glaze-n500',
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
  )
}

export interface AiTerminalProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  command?: string
  output: string
  status?: 'running' | 'success' | 'error'
  exitCode?: number
  /** 标题栏显示的工作目录 */
  cwd?: string
}

/** 命令行输出。默认最高约 300px，超出滚动；用 `className="max-h-…"` 改高度。 */

export function AiTerminal({
  command,
  output,
  status = 'success',
  exitCode,
  cwd = '~/projects/shop-web',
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
      data-slot="ai-terminal"
      data-status={status}
      className={cn(
        'glaze-on-dark flex max-h-[301px] w-full flex-col overflow-hidden rounded-inner bg-glaze-ink text-glaze-n0/95',
        className,
      )}
      {...props}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-glaze-n0/10 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <TerminalWindow size={14} weight="duotone" className="shrink-0 text-glaze-aqua-300" />
          <span className="truncate font-glaze-mono text-[11.5px] font-semibold text-glaze-n300">
            {cwd}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {status === 'running' && <StatusPill status="info" size="sm">运行中</StatusPill>}
          {status === 'success' && (
            <StatusPill status="normal" size="sm">{exitCode !== undefined ? `exit ${exitCode}` : '完成'}</StatusPill>
          )}
          {status === 'error' && (
            <StatusPill status="error" size="sm">{exitCode !== undefined ? `exit ${exitCode}` : '失败'}</StatusPill>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              'inline-flex h-6 cursor-pointer items-center gap-1 rounded-full bg-glaze-n0/10 px-2 text-[11px] font-semibold text-glaze-n0 hover:bg-glaze-n0/20',
              PRESS_CLASS,
            )}
          >
            {copied ? <Check size={11} weight="bold" /> : <Copy size={11} />}
            <span>{copied ? '已复制' : '复制'}</span>
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto px-3.5 py-3 font-glaze-mono text-[12px] leading-relaxed">
        {command && (
          <div className="mb-1.5 flex items-baseline gap-2 text-glaze-periwinkle-300">
            <span className="select-none text-glaze-aqua-300">$</span>
            <span className="font-semibold text-glaze-n0">{command}</span>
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
