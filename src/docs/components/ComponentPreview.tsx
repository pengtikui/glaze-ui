import * as React from 'react'
import { ArrowsClockwiseIcon, CodeIcon, EyeIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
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
            { value: 'preview', label: ui.common.preview, icon: <EyeIcon size={14} weight="bold" /> },
            { value: 'code', label: ui.common.code, icon: <CodeIcon size={14} weight="bold" /> },
          ]}
        />

        {tab === 'preview' && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setMountKey((k) => k + 1)}
            className="gap-1 bg-glaze-n0 text-glaze-n700 hover:text-glaze-n900"
          >
            <ArrowsClockwiseIcon size={13} />
            {ui.common.reset}
          </Button>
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
            ? 'items-center justify-center *:max-w-full'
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
