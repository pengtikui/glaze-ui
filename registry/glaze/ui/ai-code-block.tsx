import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CodeIcon, TerminalWindowIcon, TextAlignLeftIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CopyButton, type CopyButtonProps } from '@/components/ui/copy-button'
import { StatusPill } from '@/components/ui/status-pill'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiCodeBlockProps extends React.ComponentProps<'div'> {
  /** Source code that is shown and copied */
  code: string
  /** Language name shown in the header */
  language?: string
  /** Shows line numbers beside the code */
  showLineNumbers?: boolean
  /** Colors +/- lines as a unified diff */
  diff?: boolean
  /** light for white or pastel cards, dark for a dark terminal look */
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

/** File name; with children the language tag is shown on the right, otherwise only the language. */
export function AiCodeBlockTitle({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { language, isDark } = React.useContext(AiCodeBlockContext)
  return (
    <div
      data-slot="ai-code-block-title"
      className={cn('flex min-w-0 items-center gap-2', className)}
      {...props}
    >
      <CodeIcon
        size={14}
        weight="bold"
        className={isDark ? 'text-glaze-accent-300' : 'text-glaze-accent-700'}
      />
      <span
        className={cn(
          'truncate font-glaze-mono text-xs font-medium',
          isDark ? 'text-glaze-n300' : 'text-glaze-n700',
        )}
      >
        {children ?? language}
      </span>
      {children && (
        <span
          className={cn(
            'rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium uppercase',
            isDark ? 'bg-glaze-n0/10 text-glaze-accent-300' : 'bg-glaze-n0 text-glaze-n500',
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

/** Toggles wrapping of long lines. */
export function AiCodeBlockWrapButton({
  className,
  ...props
}: React.ComponentProps<'button'>) {
  const { isDark, wrap, setWrap } = React.useContext(AiCodeBlockContext)
  return (
    <button
      data-slot="ai-code-block-wrap-button"
      type="button"
      aria-label="切换自动换行"
      aria-pressed={wrap}
      className={cn(
        'glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-xs font-medium glaze-focus',
        PRESS_CLASS,
        isDark
          ? wrap
            ? 'bg-glaze-n0/20 text-glaze-n0'
            : 'text-glaze-n300 hover:bg-glaze-n0/10'
          : wrap
            ? 'bg-glaze-accent-100 text-glaze-accent-900'
            : 'text-glaze-n600 hover:bg-glaze-raised',
        className,
      )}
      {...mergeProps<'button'>({ onClick: () => setWrap((w) => !w) }, props)}
    >
      <TextAlignLeftIcon size={14} weight="bold" />
      <span className="hidden sm:inline">{wrap ? '不换行' : '换行'}</span>
    </button>
  )
}

export function AiCodeBlockCopyButton({
  className,
  ...props
}: Omit<CopyButtonProps, 'value'>) {
  const { code, isDark } = React.useContext(AiCodeBlockContext)
  return (
    <CopyButton
      data-slot="ai-code-block-copy-button"
      value={code}
      variant={isDark ? 'dark-surface' : 'secondary'}
      size="sm"
      className={cn(
        'h-7 gap-1 px-2.5 text-xs',
        !isDark && 'bg-glaze-n0 hover:bg-glaze-n100',
        className,
      )}
      {...props}
    />
  )
}

/** Code area, 360px max height by default, scrolls beyond that; change the height with `className="max-h-…"`. */
export function AiCodeBlockContent({
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children'>) {
  const { code, showLineNumbers, diff, isDark, wrap } = React.useContext(AiCodeBlockContext)
  const lines = React.useMemo(() => code.replace(/\n$/, '').split('\n'), [code])

  return (
    <div
      data-slot="ai-code-block-content"
      tabIndex={0}
      dir="ltr"
      className={cn(
        'max-h-90 min-h-0 flex-1 overflow-auto px-3 py-3 font-glaze-mono text-xs leading-relaxed',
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
                'flex rounded-thumb px-1.5',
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
                    'mr-3 inline-block w-6 shrink-0 text-right text-xs select-none',
                    isDark ? 'text-glaze-n0/70' : 'text-glaze-n500',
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
  /** Command shown after the $ prompt, also copied with the output */
  command?: string
  /** Text printed by the command */
  output: string
  /** Run state, shown as a pill in the title bar */
  status?: 'running' | 'success' | 'error'
  /** Exit code shown in the status pill after the command ends */
  exitCode?: number
  /** Working directory shown in the title bar */
  cwd?: string
}

/** Command output. About 300px max height by default, scrolls beyond that; change the height with `className="max-h-…"`. */

export function AiTerminal({
  command,
  output,
  status = 'success',
  exitCode,
  cwd = '~/projects/shop-web',
  className,
  ...props
}: AiTerminalProps) {
  const copyText = command ? `$ ${command}\n${output}` : output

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
          <TerminalWindowIcon size={14} weight="duotone" className="shrink-0 text-glaze-aqua-300" />
          <span dir="ltr" className="truncate font-glaze-mono text-xs font-medium text-glaze-n300">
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
          <CopyButton
            value={copyText}
            variant="dark-surface"
            size="sm"
            className="h-6 gap-1 px-2 text-xs"
          />
        </div>
      </div>

      <div dir="ltr" className="min-h-0 flex-1 overflow-auto px-3.5 py-3 font-glaze-mono text-xs leading-relaxed">
        {command && (
          <div className="mb-1.5 flex items-baseline gap-2 text-glaze-accent-300">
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
