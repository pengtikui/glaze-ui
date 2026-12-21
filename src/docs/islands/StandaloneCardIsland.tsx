import * as React from 'react'
import { useToast } from '@/components/ui/toast'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import type { CardPreviewRenderers } from '@/docs/examples/card-previews'

export interface StandaloneCardIslandProps {
  slug: string
  size: CardSummary['size']
}

const MAX_WIDTH: Record<CardSummary['size'], string> = {
  s: 'max-w-[340px]',
  t: 'max-w-[340px]',
  w: 'max-w-[680px]',
  l: 'max-w-[680px]',
  f: 'max-w-[1200px]',
}

let renderersPromise: Promise<CardPreviewRenderers> | undefined

/** `?lang=en` (links from English pages) loads the `.en` twin with English sample data. */
function loadRenderers(): Promise<CardPreviewRenderers> {
  renderersPromise ??= (
    new URLSearchParams(window.location.search).get('lang') === 'en'
      ? import('@/docs/examples/card-previews.en')
      : import('@/docs/examples/card-previews')
  ).then((m) => m.CARD_PREVIEW_RENDERERS)
  return renderersPromise
}

function StandaloneCardView({ slug, size }: StandaloneCardIslandProps) {
  const toast = useToast()
  const [demoSwitch, setDemoSwitch] = React.useState(true)
  const renderPreview = React.use(loadRenderers())[slug]

  if (!renderPreview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
        <div className="rounded-tile shadow-glaze-tile bg-glaze-n0 p-8 text-center">
          <h1 className="m-0 font-glaze-display text-xl font-semibold">没有这张卡片：{slug}</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
      <div className={`w-full ${MAX_WIDTH[size]}`}>
        {renderPreview({ toast, demoSwitch, setDemoSwitch })}
      </div>
    </div>
  )
}

/** Pure standalone Card canvas — renders a single card cleanly outside the docs frame. */
export function StandaloneCardIsland(props: StandaloneCardIslandProps) {
  return (
    <GlazeProviders pathname={`/view/cards/${props.slug}`}>
      <React.Suspense fallback={null}>
        <StandaloneCardView {...props} />
      </React.Suspense>
    </GlazeProviders>
  )
}
