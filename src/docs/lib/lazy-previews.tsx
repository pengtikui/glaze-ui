import * as React from 'react'

/**
 * Previews that load one chunk each (`CARD_PREVIEW_LOADERS`, `BLOCK_LOADERS`).
 *
 * While prerendering, every preview is loaded up front and read synchronously. In the browser,
 * `use()` suspends until the preview's chunk has arrived: inside <Suspense>, React keeps the
 * prerendered HTML on screen meanwhile and hydrates it in place.
 */
export interface PreviewStore<T> {
  has: (slug: string) => boolean
  use: (slug: string) => T | undefined
  /** Server only: call once, at module level, before the first render. */
  loadAll: () => Promise<void>
}

export function createPreviewStore<T>(loaders: Record<string, () => Promise<T>>): PreviewStore<T> {
  const pending = new Map<string, Promise<T>>()
  let loaded: Record<string, T> | undefined

  return {
    has: (slug) => slug in loaders,
    use(slug) {
      if (!(slug in loaders)) return undefined
      // `import.meta.env.SSR` is a build-time constant, so the hook order is stable per bundle.
      if (import.meta.env.SSR) return loaded?.[slug]
      let promise = pending.get(slug)
      if (!promise) {
        promise = loaders[slug]()
        pending.set(slug, promise)
      }
      return React.use(promise)
    },
    async loadAll() {
      const entries = await Promise.all(
        Object.entries(loaders).map(async ([slug, load]) => [slug, await load()] as const),
      )
      loaded = Object.fromEntries(entries)
    },
  }
}

/**
 * `near` turns true once the element is within a screen or so of the viewport, and stays true.
 * `eager` elements start out near: they are prerendered and load right away.
 */
export function useNearViewport<T extends Element>(eager = false) {
  const ref = React.useRef<T>(null)
  const [near, setNear] = React.useState(eager)

  React.useEffect(() => {
    const element = ref.current
    if (near || !element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [near])

  return [ref, near] as const
}
