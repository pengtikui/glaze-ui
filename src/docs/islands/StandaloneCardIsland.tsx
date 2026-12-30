import * as React from 'react'
import { useToast } from '@/components/ui/toast'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_LOADERS } from '@/docs/examples/card-preview-loaders'
import type { CardPreview } from '@/docs/examples/types'
import { getStandaloneLocale, useStandaloneLocale } from '@/docs/islands/standalone-locale'

export interface StandaloneCardIslandProps {
  slug: string
  /** Document title for `?lang=en` */
  titleEn: string
  title: string
  size: CardSummary['size']
}

const MAX_WIDTH: Record<CardSummary['size'], string> = {
  s: 'max-w-[340px]',
  t: 'max-w-[340px]',
  w: 'max-w-[680px]',
  l: 'max-w-[680px]',
  f: 'max-w-[1200px]',
}

const previews = new Map<string, Promise<CardPreview | undefined>>()

/** `?lang=en` (links from English pages) loads the `.en` twin with English sample data. */
function loadPreview(slug: string): Promise<CardPreview | undefined> {
  let preview = previews.get(slug)
  if (!preview) {
    const loaders =
      getStandaloneLocale() === 'en'
        ? import('@/docs/examples/card-preview-loaders.en').then((m) => m.CARD_PREVIEW_LOADERS)
        : Promise.resolve(CARD_PREVIEW_LOADERS)
    preview = loaders.then((all) => all[slug]?.())
    previews.set(slug, preview)
  }
  return preview
}

function StandaloneCardView({ slug, size, title }: Pick<StandaloneCardIslandProps, 'slug' | 'size' | 'title'>) {
  const toast = useToast()
  const [demoSwitch, setDemoSwitch] = React.useState(true)
  const renderPreview = React.use(loadPreview(slug))

  if (!renderPreview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
        <div className="rounded-tile border border-glaze-hairline bg-glaze-n0 p-8 text-center">
          <h1 className="m-0 font-glaze-display text-xl font-semibold">{getStandaloneLocale() === 'en' ? 'Card not found: ' : '没有这张卡片：'}{slug}</h1>
        </div>
      </div>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
      <h1 className="sr-only">{title}</h1>
      <div className={`w-full ${MAX_WIDTH[size]}`}>
        {renderPreview({ toast, demoSwitch, setDemoSwitch })}
      </div>
    </main>
  )
}

/** Pure standalone Card canvas — renders a single card cleanly outside the docs frame. */
export function StandaloneCardIsland({ titleEn, ...props }: StandaloneCardIslandProps) {
  const locale = useStandaloneLocale(`${titleEn} · Glaze Card`)
  return (
    <GlazeProviders pathname={`/view/cards/${props.slug}`} locale={locale}>
      <React.Suspense fallback={null}>
        <StandaloneCardView {...props} title={locale === 'en' ? titleEn : props.title} />
      </React.Suspense>
    </GlazeProviders>
  )
}
