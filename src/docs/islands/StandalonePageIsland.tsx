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

/**
 * Pages pick their accent with a `glaze-accent-<hue>` class on their root. Popups render in a portal
 * outside that root, so the preview mirrors the class onto <html>, as a real app would set it.
 */
function useHoistAccent(ref: React.RefObject<HTMLDivElement | null>) {
  React.useEffect(() => {
    const host = ref.current
    if (!host) return
    const html = document.documentElement
    let applied: string | null = null
    const find = () => {
      const el = host.querySelector('[class^="glaze-accent-"], [class*=" glaze-accent-"]')
      const cls = el ? Array.from(el.classList).find((c) => /^glaze-accent-[a-z]+$/.test(c)) : undefined
      if (!cls) return false
      html.classList.add(cls)
      applied = cls
      return true
    }
    if (find()) {
      return () => {
        if (applied) html.classList.remove(applied)
      }
    }
    const observer = new MutationObserver(() => {
      if (find()) observer.disconnect()
    })
    observer.observe(host, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      if (applied) html.classList.remove(applied)
    }
  }, [ref])
}

export interface StandalonePageIslandProps {
  slug: string
  /** Pages that bring their own app shell render edge to edge. */
  fullBleed?: boolean
}

/** Pure standalone full Page canvas — completely outside the docs site frame. */
export function StandalonePageIsland({ slug, fullBleed = false }: StandalonePageIslandProps) {
  const Page = lazyPage(slug)
  const hostRef = React.useRef<HTMLDivElement>(null)
  useHoistAccent(hostRef)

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
    <div ref={hostRef} className="contents">
      <React.Suspense fallback={null}>
        <Page />
      </React.Suspense>
    </div>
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
