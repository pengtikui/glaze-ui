import * as React from 'react'
import { ArrowsClockwise, Code, Eye } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SegmentedControl } from '@/components/ui/segmented-control'
import type { PreviewSurface } from '@/docs/examples/types'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

export interface ComponentPreviewProps {
  children: React.ReactNode
  /**
   * The code panel. On docs pages this is a build-time highlighted, static Astro slot,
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
  const locale = useLocale()
  const ui = getUi(locale)
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const [mountKey, setMountKey] = React.useState(0)

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between gap-2">
        <SegmentedControl
          size="sm"
          value={tab}
          onValueChange={setTab}
          className="bg-glaze-n100"
          options={[
            { value: 'preview', label: ui.common.preview, icon: <Eye size={14} weight="bold" /> },
            { value: 'code', label: ui.common.code, icon: <Code size={14} weight="bold" /> },
          ]}
        />

        {tab === 'preview' && (
          <button
            type="button"
            onClick={() => setMountKey((k) => k + 1)}
            title={ui.common.reset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-glaze-n0 px-3 py-1.5 text-xs font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900"
          >
            <ArrowsClockwise size={13} />
            <span>{ui.common.reset}</span>
          </button>
        )}
      </div>

      {/* Both panels stay mounted (toggled with `hidden`) so the static code slot is never re-created. */}
      <div
        key={mountKey}
        hidden={tab !== 'preview'}
        className={cn(
          'flex w-full rounded-tile p-6 sm:p-8',
          surface === 'white' && 'bg-glaze-n0 text-glaze-n900',
          surface === 'canvas' && 'bg-glaze-n100 text-glaze-n900',
          surface === 'dark' && 'glaze-on-dark bg-glaze-ink text-glaze-n0',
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
