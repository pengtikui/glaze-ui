import * as React from 'react'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { BLOCK_LOADERS } from '@/docs/examples/block-loaders'
import { getStandaloneLocale, useStandaloneLocale } from '@/docs/islands/standalone-locale'

const lazyBlocks = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

/** `?lang=en` (links from English pages) loads the `.en` twin with English sample data. */
function loadersModule(): Promise<{ BLOCK_LOADERS: typeof BLOCK_LOADERS }> {
  return getStandaloneLocale() === 'en'
    ? import('@/docs/examples/block-loaders.en')
    : Promise.resolve({ BLOCK_LOADERS })
}

function lazyBlock(slug: string) {
  if (!BLOCK_LOADERS[slug]) return null
  const load = () => loadersModule().then((m) => m.BLOCK_LOADERS[slug]())
  let Block = lazyBlocks.get(slug)
  if (!Block) {
    Block = React.lazy(() => load().then((component) => ({ default: component })))
    lazyBlocks.set(slug, Block)
  }
  return Block
}

/** Pure standalone Block canvas — renders a reusable composite Block outside the docs frame. */
export function StandaloneBlockIsland({ slug, title, titleEn }: { slug: string; title: string; titleEn: string }) {
  const Block = lazyBlock(slug)
  const locale = useStandaloneLocale(`${titleEn} · Glaze Block`)

  return (
    <GlazeProviders pathname={`/view/blocks/${slug}`} locale={locale}>
      {Block ? (
        <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
          <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
            <React.Suspense fallback={null}>
              {slug !== 'site-header-block' && slug !== 'workspace-doc-editor-block' && (
                <h1 className="sr-only">{locale === 'en' ? titleEn : title}</h1>
              )}
              <Block />
            </React.Suspense>
          </main>
        </div>
      ) : (
        <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
          <div className="rounded-tile border border-glaze-hairline bg-glaze-n0 p-8 text-center">
            <h1 className="m-0 font-glaze-display text-xl font-semibold">{locale === 'en' ? 'Block not found: ' : '没有这个区块：'}{slug}</h1>
          </div>
        </div>
      )}
    </GlazeProviders>
  )
}
