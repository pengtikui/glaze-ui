import * as React from 'react'
import { ArrowsClockwise, Code, Eye } from '@phosphor-icons/react'
import { cn } from 'cn'
import type { PreviewSurface } from '@/docs/examples/types'

export interface ComponentPreviewProps {
  children: React.ReactNode
  /**
   * The "代码" panel. On docs pages this is a build-time highlighted, static Astro slot,
   * so demo source never has to be serialized into island props or highlighted in the browser.
   */
  codePanel?: React.ReactNode
  minHeight?: number
  align?: 'center' | 'start'
  surface?: PreviewSurface
  className?: string
}

export function ComponentPreview({
  children,
  codePanel,
  minHeight = 200,
  align = 'center',
  surface = 'white',
  className,
}: ComponentPreviewProps) {
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const [mountKey, setMountKey] = React.useState(0)

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-glaze-n100 p-1">
          <button
            type="button"
            onClick={() => setTab('preview')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors',
              tab === 'preview'
                ? 'bg-glaze-n0 text-glaze-n900 shadow-[0_1px_2px_rgba(16,24,40,0.08)]'
                : 'text-glaze-n700 hover:text-glaze-n900',
            )}
          >
            <Eye size={14} weight="bold" />
            <span>预览</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('code')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors',
              tab === 'code'
                ? 'bg-glaze-n0 text-glaze-n900 shadow-[0_1px_2px_rgba(16,24,40,0.08)]'
                : 'text-glaze-n700 hover:text-glaze-n900',
            )}
          >
            <Code size={14} weight="bold" />
            <span>代码</span>
          </button>
        </div>

        {tab === 'preview' && (
          <button
            type="button"
            onClick={() => setMountKey((k) => k + 1)}
            title="重置示例状态"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-glaze-n0 px-3 py-1.5 text-[12px] font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900"
          >
            <ArrowsClockwise size={13} />
            <span>重置</span>
          </button>
        )}
      </div>

      {/* Both panels stay mounted (toggled with `hidden`) so the static code slot is never re-created. */}
      <div
        key={mountKey}
        hidden={tab !== 'preview'}
        className={cn(
          'flex w-full rounded-[24px] p-6 sm:p-8',
          surface === 'white' && 'bg-glaze-n0 text-glaze-n900',
          surface === 'canvas' && 'bg-glaze-n100 text-glaze-n900',
          surface === 'dark' && 'glaze-on-dark bg-glaze-sky-dark text-white',
          align === 'center'
            ? 'items-center justify-center'
            : 'flex-col items-stretch justify-start',
        )}
        style={{ minHeight }}
      >
        {children}
      </div>
      <div hidden={tab !== 'code'}>{codePanel}</div>
    </div>
  )
}
