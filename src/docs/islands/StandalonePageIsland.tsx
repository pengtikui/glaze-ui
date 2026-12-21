import * as React from 'react'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { PAGE_LOADERS } from '@/docs/examples/page-loaders'

const lazyPages = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

function lazyPage(slug: string) {
  const load = PAGE_LOADERS[slug]
  if (!load) return null
  let Page = lazyPages.get(slug)
  if (!Page) {
    Page = React.lazy(() => load().then((component) => ({ default: component })))
    lazyPages.set(slug, Page)
  }
  return Page
}

export interface StandalonePageIslandProps {
  slug: string
  /** Pages that bring their own app shell render edge to edge. */
  fullBleed?: boolean
}

/** Pure standalone full Page canvas — completely outside the docs site frame. */
export function StandalonePageIsland({ slug, fullBleed = false }: StandalonePageIslandProps) {
  const Page = lazyPage(slug)

  if (!Page) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
        <div className="rounded-tile shadow-glaze-tile bg-glaze-n0 p-8 text-center">
          <h1 className="m-0 font-glaze-display text-2xl font-semibold">没有这个页面：{slug}</h1>
        </div>
      </div>
    )
  }

  const page = (
    <React.Suspense fallback={null}>
      <Page />
    </React.Suspense>
  )

  return (
    <GlazeProviders pathname={`/view/pages/${slug}`}>
      {fullBleed ? (
        page
      ) : (
        <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
          <main className="mx-auto max-w-312 px-6 py-10">{page}</main>
        </div>
      )}
    </GlazeProviders>
  )
}
