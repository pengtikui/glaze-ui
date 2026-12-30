import * as React from 'react'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { PAGE_LOADERS } from '@/docs/examples/page-loaders'
import { getStandaloneLocale, useStandaloneLocale } from '@/docs/islands/standalone-locale'

const lazyPages = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

/** `?lang=en` (links from English pages) loads the `.en` twin with English sample data. */
function loadersModule(): Promise<{ PAGE_LOADERS: typeof PAGE_LOADERS }> {
  return getStandaloneLocale() === 'en'
    ? import('@/docs/examples/page-loaders.en')
    : Promise.resolve({ PAGE_LOADERS })
}

function lazyPage(slug: string) {
  if (!PAGE_LOADERS[slug]) return null
  const load = () => loadersModule().then((m) => m.PAGE_LOADERS[slug]())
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
  /** Document title for `?lang=en` */
  titleEn: string
  /** Pages that bring their own app shell render edge to edge. */
  fullBleed?: boolean
}

/** Pure standalone full Page canvas — completely outside the docs site frame. */
export function StandalonePageIsland({ slug, titleEn, fullBleed = false }: StandalonePageIslandProps) {
  const Page = lazyPage(slug)
  const hostRef = React.useRef<HTMLDivElement>(null)
  useHoistAccent(hostRef)
  const locale = useStandaloneLocale(titleEn)

  if (!Page) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
        <div className="rounded-tile border border-glaze-hairline bg-glaze-n0 p-8 text-center">
          <h1 className="m-0 font-glaze-display text-2xl font-semibold">{locale === 'en' ? 'Page not found: ' : '没有这个页面：'}{slug}</h1>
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
    <GlazeProviders pathname={`/view/pages/${slug}`} locale={locale}>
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
