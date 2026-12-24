import { stripLocalePrefix, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'

export interface TopNavItem {
  label: string
  to: string
  active: boolean
}

/** The header's section links, with the one that owns `pathname` marked active. */
export function getTopNav(locale: Locale, pathname: string): TopNavItem[] {
  const { nav } = getUi(locale)
  const path = stripLocalePrefix(pathname)
  const inComponents = path.startsWith('/docs/components')
  const isAiAgent = path === '/docs/ai-agent'
  return [
    { label: nav.docs, to: '/docs', active: path.startsWith('/docs') && !inComponents && !isAiAgent },
    { label: nav.components, to: '/docs/components', active: inComponents },
    { label: nav.icons, to: '/icons', active: path.startsWith('/icons') },
    { label: nav.cards, to: '/cards', active: path.startsWith('/cards') },
    { label: nav.blocks, to: '/blocks', active: path.startsWith('/blocks') },
    { label: nav.pages, to: '/pages', active: path.startsWith('/pages') },
    { label: nav.aiAgent, to: '/docs/ai-agent', active: isAiAgent },
  ]
}
