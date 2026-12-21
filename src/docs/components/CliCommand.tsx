import * as React from 'react'
import { Check, Copy, TerminalWindow } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useToast } from '@/components/ui/toast'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

type Pm = 'pnpm' | 'npm' | 'yarn' | 'bun'

const PM_PREFIX: Record<Pm, string> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
  yarn: 'yarn dlx',
  bun: 'bunx --bun',
}

export interface CliCommandProps {
  /** Command arguments after runner, e.g. "shadcn@latest add @glaze/button" */
  command: string
  className?: string
  compact?: boolean
}

export function CliCommand({ command, className, compact = false }: CliCommandProps) {
  const toast = useToast()
  const locale = useLocale()
  const ui = getUi(locale)
  const [pm, setPm] = React.useState<Pm>('pnpm')
  const [copied, setCopied] = React.useState(false)

  const fullCommand = `${PM_PREFIX[pm]} ${command}`

  const handleCopy = () => {
    navigator.clipboard?.writeText(fullCommand).catch(() => {})
    setCopied(true)
    toast({ title: ui.common.copiedCommandToast, description: fullCommand, status: 'normal' })
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      className={cn(
        'glaze-on-dark overflow-hidden rounded-inner bg-(--docs-code-surface) text-glaze-n100',
        className,
      )}
    >
      {!compact && (
        <div className="flex items-center justify-between border-b border-glaze-n0/10 px-3.5 py-2">
          <div className="flex items-center gap-1">
            <TerminalWindow size={14} className="mr-1.5 text-glaze-n500" />
            {(['pnpm', 'npm', 'yarn', 'bun'] as Pm[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPm(item)}
                className={cn(
                  'cursor-pointer rounded-full px-2.5 py-1 font-glaze-mono text-2xs font-medium transition-colors',
                  pm === item
                    ? 'bg-glaze-n0/15 text-glaze-n0'
                    : 'text-glaze-n400 hover:text-glaze-n150',
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0/10 px-3 py-1 text-xs font-medium text-glaze-n150 transition-colors hover:bg-glaze-n0/15 hover:text-glaze-n0"
          >
            {copied ? <Check size={13} weight="bold" className="text-glaze-mint-300" /> : <Copy size={13} />}
            <span>{copied ? ui.common.copied : ui.common.copy}</span>
          </button>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <code className="docs-code-scroll overflow-x-auto font-glaze-mono text-sm whitespace-nowrap text-glaze-n100">
          <span className="text-glaze-accent-300">{PM_PREFIX[pm]}</span>{' '}
          <span className="text-glaze-n100">{command}</span>
        </code>
        {compact && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={ui.common.copyCommandAria}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-n0/10 text-glaze-n150 hover:bg-glaze-n0/20 hover:text-glaze-n0"
          >
            {copied ? <Check size={13} weight="bold" className="text-glaze-mint-300" /> : <Copy size={13} />}
          </button>
        )}
      </div>
    </div>
  )
}
