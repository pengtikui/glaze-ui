import * as React from 'react'
import { useToast } from '@/components/ui/toast'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_RENDERERS } from '@/docs/examples/card-previews'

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

function StandaloneCardView({ slug, size }: StandaloneCardIslandProps) {
  const toast = useToast()
  const [demoSwitch, setDemoSwitch] = React.useState(true)
  const renderPreview = CARD_PREVIEW_RENDERERS[slug]

  if (!renderPreview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
        <div className="rounded-tile bg-glaze-n0 p-8 text-center">
          <h1 className="m-0 font-glaze-display text-[22px] font-extrabold">没有这张卡片：{slug}</h1>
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
      <StandaloneCardView {...props} />
    </GlazeProviders>
  )
}
