import * as React from 'react'
import type { SourcePayload } from '@/docs/data/site'

const cache = new Map<string, Promise<SourcePayload>>()

/** Fetch (once) the prerendered, Shiki-highlighted source of a card or block. */
export function loadSource(kind: 'cards' | 'blocks', slug: string): Promise<SourcePayload> {
  const url = `/source/${kind}/${slug}.json`
  let pending = cache.get(url)
  if (!pending) {
    pending = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json() as Promise<SourcePayload>
    })
    pending.catch(() => cache.delete(url))
    cache.set(url, pending)
  }
  return pending
}

/** `null` while loading (or when `slug` is `null`); refetches when the slug changes. */
export function useSource(kind: 'cards' | 'blocks', slug: string | null): SourcePayload | null {
  const [state, setState] = React.useState<{ slug: string; payload: SourcePayload } | null>(null)

  React.useEffect(() => {
    if (!slug) return
    let alive = true
    loadSource(kind, slug).then(
      (payload) => alive && setState({ slug, payload }),
      () => {},
    )
    return () => {
      alive = false
    }
  }, [kind, slug])

  return state && state.slug === slug ? state.payload : null
}
