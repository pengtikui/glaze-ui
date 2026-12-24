import * as React from 'react'
import { TerminalWindowIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { SiteCopyButton } from '@/docs/components/SiteCopyButton'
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
  const locale = useLocale()
  const ui = getUi(locale)
  const [pm, setPm] = React.useState<Pm>('pnpm')

  const fullCommand = `${PM_PREFIX[pm]} ${command}`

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
            <TerminalWindowIcon size={14} className="mr-1.5 text-glaze-n500" />
            <ToggleGroup
              value={[pm]}
              onValueChange={([next]) => next && setPm(next as Pm)}
              aria-label={ui.common.packageManagerAria}
              className="rounded-none bg-transparent p-0"
            >
              {(Object.keys(PM_PREFIX) as Pm[]).map((item) => (
                <ToggleGroupItem
                  key={item}
                  value={item}
                  className="h-6 bg-transparent px-2.5 font-glaze-mono text-2xs text-glaze-n400 hover:bg-transparent hover:text-glaze-n150 data-pressed:bg-glaze-n0/15 data-pressed:text-glaze-n0"
                >
                  {item}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <SiteCopyButton
            value={fullCommand}
            toastTitle={ui.common.copiedCommandToast}
            variant="dark-surface"
            className="h-7"
          />
        </div>
      )}

      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <code className="docs-code-scroll overflow-x-auto font-glaze-mono text-sm whitespace-nowrap text-glaze-n100">
          <span className="text-glaze-accent-300">{PM_PREFIX[pm]}</span>{' '}
          <span className="text-glaze-n100">{command}</span>
        </code>
        {compact && (
          <SiteCopyButton
            value={fullCommand}
            toastTitle={ui.common.copiedCommandToast}
            aria-label={ui.common.copyCommandAria}
            variant="dark-surface"
            size="icon"
            className="size-7"
          />
        )}
      </div>
    </div>
  )
}
