import * as React from 'react'
import { CaretDown, GithubLogo, List, MagnifyingGlass, Robot, Translate } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SITE_CONFIG, type SearchIndex } from '@/docs/data/site'
import {
  isLocale,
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
import { Kbd } from '@/components/ui/kbd'
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/components/ui/menu'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { PRESS_CLASS } from '@/lib/motion'
import { GlazeLogo } from './GlazeLogo'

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
              <button
                type="button"
                onClick={onOpenMobileMenu}
                aria-label={ui.nav.openMenuAriaLabel}
                className={cn(
                  'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-glaze-n0 text-glaze-n900 transition-colors hover:bg-glaze-n100 lg:hidden',
                  PRESS_CLASS,
                )}
              >
                <List size={18} weight="bold" />
              </button>
            )}
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 no-underline outline-none glaze-focus"
            >
              <GlazeLogo
                size={30}
                className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span className="font-glaze-display text-[16px] font-bold tracking-[-0.02em] text-glaze-sky-900">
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
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap no-underline transition-colors duration-150',
                    active
                      ? 'bg-glaze-sky-900 text-glaze-on-inverse'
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
            <button
              type="button"
              onClick={() => setSearch(true)}
              onPointerEnter={() => preloadSearch(locale)}
              onFocus={() => preloadSearch(locale)}
              className="inline-flex h-9.5 cursor-pointer items-center gap-2 rounded-full bg-glaze-n0 px-3.5 text-[13px] font-medium text-glaze-n600 transition-colors hover:bg-glaze-n100/80 hover:text-glaze-n900"
            >
              <MagnifyingGlass size={15} weight="bold" />
              <span>{ui.nav.search}</span>
              <Kbd className="hidden bg-glaze-canvas px-2 sm:inline-flex">⌘K</Kbd>
            </button>

            <Menu>
              <MenuTrigger
                aria-label={ui.nav.languageAriaLabel}
                title={ui.nav.languageAriaLabel}
                className="inline-flex h-9.5 cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 text-[12px] font-semibold text-glaze-n800 transition-colors outline-none glaze-focus hover:bg-glaze-n100/80 hover:text-glaze-sky-900 data-popup-open:bg-glaze-n100/80"
              >
                <Translate size={15} weight="bold" className="text-glaze-n600" />
                <span>{LOCALE_LABELS[locale].short}</span>
                <CaretDown size={12} weight="bold" className="text-glaze-n600" />
              </MenuTrigger>
              <MenuContent align="end" className="min-w-36">
                <MenuRadioGroup
                  value={locale}
                  onValueChange={(value) => {
                    if (isLocale(value)) handleSwitchLocale(value)
                  }}
                >
                  {LOCALES.map((item) => (
                    <MenuRadioItem key={item} value={item} lang={LOCALE_HTML_LANG[item]}>
                      {LOCALE_LABELS[item].native}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuContent>
            </Menu>

            <ThemeToggle className="h-9.5 w-9.5 bg-glaze-n0 hover:bg-glaze-n100/80" />

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.nav.githubAriaLabel}
              title="GitHub: pengtikui/glaze-ui"
              className={cn(
                'inline-flex h-9.5 w-9.5 items-center justify-center rounded-full bg-glaze-n0 text-glaze-n900 no-underline transition-colors hover:bg-glaze-n100/80 hover:text-glaze-sky-900',
                PRESS_CLASS,
              )}
            >
              <GithubLogo size={17} weight="bold" />
            </a>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              title={ui.nav.llmsTitle}
              className={cn(
                'hidden h-9.5 items-center gap-1.5 rounded-full bg-glaze-periwinkle-100 px-3.5 text-[12px] font-semibold text-glaze-periwinkle-900 no-underline transition-colors hover:brightness-95 sm:inline-flex',
                PRESS_CLASS,
              )}
            >
              <Robot size={15} weight="duotone" />
              <span>llms.txt</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Secondary Pill Nav */}
      <div className="flex items-center gap-1.5 overflow-x-auto bg-glaze-canvas px-4 pb-2.5 md:hidden">
        {topNav.map((item) => {
          const active = item.match(strippedPath)
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold no-underline transition-colors',
                active ? 'bg-glaze-sky-900 text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n700',
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      {searchMounted && (
        <React.Suspense fallback={null}>
          <CommandSearch open={searchOpen} onOpenChange={setSearch} index={searchIndex} />
        </React.Suspense>
      )}
    </>
  )
}
