import * as React from 'react'
import { CaretDown, GithubLogo, List, MagnifyingGlass, Robot, Translate } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SITE_CONFIG, type SearchIndex } from '@/docs/data/site'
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
import { Link, useRouter } from '@/docs/router'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/components/ui/menu'
import { GlazeLogo } from './GlazeLogo'
import { LinkButton } from './LinkButton'
import { SiteThemeToggle } from './SiteThemeToggle'

// The ⌘K palette (cmdk + dialog) and its index are only fetched when search is first used.
const CommandSearch = React.lazy(() => import('./CommandSearch'))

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
  void import('./CommandSearch')
  loadSearchIndex(locale).catch(() => {})
}

export interface SiteHeaderProps {
  onOpenMobileMenu?: () => void
  showMobileMenuButton?: boolean
}

export function SiteHeader({ onOpenMobileMenu, showMobileMenuButton = false }: SiteHeaderProps) {
  const { pathname, locale, navigate } = useRouter()
  const ui = getUi(locale)
  const strippedPath = stripLocalePrefix(pathname)

  const topNav = React.useMemo(
    () => [
      {
        label: ui.nav.docs,
        to: '/docs',
        match: (p: string) =>
          p.startsWith('/docs') &&
          !p.startsWith('/docs/components') &&
          p !== '/docs/ai-agent',
      },
      {
        label: ui.nav.components,
        to: '/docs/components',
        match: (p: string) => p.startsWith('/docs/components'),
      },
      { label: ui.nav.icons, to: '/icons', match: (p: string) => p.startsWith('/icons') },
      { label: ui.nav.cards, to: '/cards', match: (p: string) => p.startsWith('/cards') },
      { label: ui.nav.blocks, to: '/blocks', match: (p: string) => p.startsWith('/blocks') },
      { label: ui.nav.pages, to: '/pages', match: (p: string) => p.startsWith('/pages') },
      { label: ui.nav.aiAgent, to: '/docs/ai-agent', match: (p: string) => p === '/docs/ai-agent' },
    ],
    [ui],
  )

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchMounted, setSearchMounted] = React.useState(false)
  const [searchIndex, setSearchIndex] = React.useState<SearchIndex | null>(null)

  const setSearch = React.useCallback(
    (next: boolean) => {
      if (next) {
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

  // The pill row scrolls sideways on phones: bring the current section into view
  const mobileNavRef = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const nav = mobileNavRef.current
    const active = nav?.querySelector<HTMLElement>('[aria-current]')
    if (!nav || !active) return
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2
  }, [strippedPath])

  const handleSwitchLocale = (next: Locale) => {
    if (next === locale) return
    persistLocale(next)
    const search = typeof window !== 'undefined' ? window.location.search : ''
    const hash = typeof window !== 'undefined' ? window.location.hash : ''
    const base = strippedPath === '/404' ? '/' : pathname
    const nextUrl = `${switchLocalePath(base, next)}${search}${hash}`
    navigate(nextUrl)
  }

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-glaze-canvas/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Brand Lockup */}
          <div className="flex shrink-0 items-center gap-2.5">
            {showMobileMenuButton && (
              <Button
                variant="secondary"
                size="icon"
                onClick={onOpenMobileMenu}
                aria-label={ui.nav.openMenuAriaLabel}
                aria-haspopup="dialog"
                className="bg-glaze-n0 lg:hidden"
              >
                <List size={18} weight="bold" />
              </Button>
            )}
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 no-underline outline-none glaze-focus"
            >
              <GlazeLogo
                size={30}
                className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span className="font-glaze-display text-base font-semibold tracking-tight whitespace-nowrap text-glaze-n900 max-[359px]:sr-only">
                Glaze UI
              </span>
            </Link>
          </div>

          {/* Center: Borderless Floating White Capsule Navigation */}
          <nav
            aria-label={ui.nav.mainAriaLabel}
            className="hidden items-center gap-0.5 rounded-full bg-glaze-n0 p-1 lg:flex"
          >
            {topNav.map((item) => {
              const active = item.match(strippedPath)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'glaze-focus rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap no-underline transition-colors duration-150 xl:px-3.5',
                    active
                      ? 'bg-glaze-inverse text-glaze-on-inverse'
                      : 'text-glaze-n700 hover:bg-glaze-canvas hover:text-glaze-n900',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Compact Utility Pills */}
          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => setSearch(true)}
              onPointerEnter={() => preloadSearch(locale)}
              onFocus={() => preloadSearch(locale)}
              aria-haspopup="dialog"
              className="bg-glaze-n0 px-3 text-glaze-n600 hover:text-glaze-n900 sm:px-3.5"
            >
              <MagnifyingGlass size={15} weight="bold" />
              <span className="max-sm:sr-only">{ui.nav.search}</span>
              <Kbd className="hidden bg-glaze-canvas px-2 sm:inline-flex lg:max-xl:hidden">
                {searchShortcut}
              </Kbd>
            </Button>

            <Menu>
              <MenuTrigger
                aria-label={ui.nav.languageAriaLabel}
                title={ui.nav.languageAriaLabel}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 text-xs font-medium text-glaze-n800 transition-colors outline-none glaze-focus hover:bg-glaze-n100/80 hover:text-glaze-n900 data-popup-open:bg-glaze-n100/80"
              >
                <Translate size={15} weight="bold" className="text-glaze-n600" />
                <span className="max-sm:hidden">{LOCALE_LABELS[locale].short}</span>
                <CaretDown size={12} weight="bold" className="text-glaze-n600 max-sm:hidden" />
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

            <LinkButton
              href={SITE_CONFIG.githubUrl}
              external
              variant="secondary"
              size="icon"
              aria-label={ui.nav.githubAriaLabel}
              title="GitHub: pengtikui/glaze-ui"
              className="bg-glaze-n0 max-sm:hidden"
            >
              <GithubLogo size={17} weight="bold" />
            </LinkButton>

            <LinkButton
              href="/llms.txt"
              external
              variant="soft"
              title={ui.nav.llmsTitle}
              className="gap-1.5 px-3.5 text-xs max-sm:hidden"
            >
              <Robot size={15} weight="duotone" />
              <span className="lg:max-xl:sr-only">llms.txt</span>
            </LinkButton>
          </div>
        </div>
      </header>

      {/* Mobile Secondary Pill Nav */}
      <nav
        ref={mobileNavRef}
        aria-label={ui.nav.mainAriaLabel}
        className="flex items-center gap-1.5 overflow-x-auto bg-glaze-canvas px-4 pt-1 pb-2.5 sm:px-6 lg:hidden"
      >
        {topNav.map((item) => {
          const active = item.match(strippedPath)
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'glaze-focus shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium no-underline transition-colors',
                active ? 'bg-glaze-inverse text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n700',
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      {searchMounted && (
        <React.Suspense fallback={null}>
          <CommandSearch open={searchOpen} onOpenChange={setSearch} index={searchIndex} />
        </React.Suspense>
      )}
    </>
  )
}
