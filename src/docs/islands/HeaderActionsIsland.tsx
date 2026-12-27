import * as React from 'react'
import { CaretDownIcon, MagnifyingGlassIcon, TranslateIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/components/ui/menu'
import { SiteThemeToggle } from '@/docs/components/SiteThemeToggle'
import type { SearchIndex } from '@/docs/data/site'
import {
  LOCALE_HTML_LANG,
  LOCALE_LABELS,
  LOCALES,
  persistLocale,
  stripLocalePrefix,
  switchLocalePath,
  type Locale,
} from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { RouterProvider, useRouter } from '@/docs/router'

// The ⌘K palette (cmdk + dialog) and its index are only fetched when search is first used.
const CommandSearch = React.lazy(() => import('@/docs/components/CommandSearch'))

const searchIndexPromises: Partial<Record<Locale, Promise<SearchIndex>>> = {}

function loadSearchIndex(locale: Locale): Promise<SearchIndex> {
  searchIndexPromises[locale] ??= fetch(`/${locale}/search-index.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json() as Promise<SearchIndex>
    })
    .catch((error) => {
      delete searchIndexPromises[locale]
      throw error
    })
  return searchIndexPromises[locale]!
}

function preloadSearch(locale: Locale) {
  void import('@/docs/components/CommandSearch')
  loadSearchIndex(locale).catch(() => {})
}

function HeaderActions() {
  const { pathname, locale, navigate } = useRouter()
  const ui = getUi(locale)

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchMounted, setSearchMounted] = React.useState(false)
  const [searchIndex, setSearchIndex] = React.useState<SearchIndex | null>(null)

  const returnFocus = React.useRef<HTMLElement | null>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const setSearch = React.useCallback(
    (next: boolean) => {
      if (next) {
        const active = document.activeElement
        returnFocus.current = active instanceof HTMLElement && active !== document.body ? active : trigger.current
        setSearchMounted(true)
        loadSearchIndex(locale).then(setSearchIndex, () => {})
      }
      setSearchOpen(next)
    },
    [locale],
  )

  // Refresh index if locale changes while mounted
  React.useEffect(() => {
    if (searchMounted) {
      setSearchIndex(null)
      loadSearchIndex(locale).then(setSearchIndex, () => {})
    }
  }, [locale, searchMounted])

  const searchOpenRef = React.useRef(searchOpen)
  searchOpenRef.current = searchOpen

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch(!searchOpenRef.current)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setSearch])

  // ⌘ only exists on Apple keyboards; decided after hydration because the HTML is prerendered
  const [searchShortcut, setSearchShortcut] = React.useState('⌘K')
  React.useEffect(() => {
    if (!/mac|iphone|ipad|ipod/i.test(navigator.platform)) setSearchShortcut('Ctrl K')
  }, [])

  const handleSwitchLocale = (next: Locale) => {
    if (next === locale) return
    persistLocale(next)
    const base = stripLocalePrefix(pathname) === '/404' ? '/' : pathname
    navigate(`${switchLocalePath(base, next)}${window.location.search}${window.location.hash}`)
  }

  return (
    <>
      <Button
        variant="secondary"
        ref={trigger}
        onClick={() => setSearch(true)}
        onPointerEnter={() => preloadSearch(locale)}
        onFocus={() => preloadSearch(locale)}
        aria-haspopup="dialog"
        className="bg-glaze-n0 px-3 text-glaze-n600 hover:text-glaze-n900 sm:px-3.5"
      >
        <MagnifyingGlassIcon size={15} weight="bold" />
        <span className="max-sm:sr-only">{ui.nav.search}</span>
        <Kbd className="hidden bg-glaze-canvas px-2 sm:inline-flex lg:max-xl:hidden">{searchShortcut}</Kbd>
      </Button>

      <Menu>
        <MenuTrigger
          aria-label={`${ui.nav.languageAriaLabel} ${LOCALE_LABELS[locale].short}`}
          title={ui.nav.languageAriaLabel}
          className="glaze-hit-area inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 text-xs font-medium text-glaze-n800 transition-colors outline-none glaze-focus hover:bg-glaze-n100/80 hover:text-glaze-n900 data-popup-open:bg-glaze-n100/80"
        >
          <TranslateIcon size={15} weight="bold" className="text-glaze-n600" />
          <span className="max-sm:hidden">{LOCALE_LABELS[locale].short}</span>
          <CaretDownIcon size={12} weight="bold" className="text-glaze-n600 max-sm:hidden" />
        </MenuTrigger>
        <MenuContent align="end" className="min-w-36">
          <MenuRadioGroup value={locale} onValueChange={handleSwitchLocale}>
            {LOCALES.map((item) => (
              <MenuRadioItem key={item} value={item} lang={LOCALE_HTML_LANG[item]}>
                {LOCALE_LABELS[item].native}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuContent>
      </Menu>

      <SiteThemeToggle className="h-10 w-10 bg-glaze-n0 hover:bg-glaze-n100/80" />

      {searchMounted && (
        <React.Suspense fallback={null}>
          <CommandSearch returnFocus={returnFocus} open={searchOpen} onOpenChange={setSearch} index={searchIndex} />
        </React.Suspense>
      )}
    </>
  )
}

export interface HeaderActionsIslandProps {
  pathname: string
  locale: Locale
}

/**
 * The header's only interactive part: search, language and theme. The rest of the header is
 * static HTML (`src/components/SiteHeader.astro`), so its links work before any script loads.
 */
export function HeaderActionsIsland({ pathname, locale }: HeaderActionsIslandProps) {
  return (
    <RouterProvider pathname={pathname} locale={locale}>
      <HeaderActions />
    </RouterProvider>
  )
}
