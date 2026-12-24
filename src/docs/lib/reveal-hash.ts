import * as React from 'react'
import { useRouter } from '@/docs/router'

/**
 * Links such as `/cards#kpi-card` (search results, the table of contents) can point at an item the
 * current filters hide. Clears the filters, then scrolls to it.
 */
export function useRevealHash(isItem: (id: string) => boolean, reset: () => void) {
  const { hash } = useRouter()
  const latest = React.useRef({ isItem, reset })
  latest.current = { isItem, reset }
  const pending = React.useRef('')

  React.useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (!id || document.getElementById(id) || !latest.current.isItem(id)) return
    pending.current = id
    latest.current.reset()
  }, [hash])

  // Runs after every render: the target exists once the cleared filters are on screen
  React.useEffect(() => {
    const target = pending.current && document.getElementById(pending.current)
    if (!target) return
    pending.current = ''
    target.scrollIntoView()
  })
}
