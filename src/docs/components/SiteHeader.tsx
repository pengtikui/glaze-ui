import * as React from 'react'
import { GithubLogo, List, MagnifyingGlass, Robot } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SITE_CONFIG, type SearchIndex } from '@/docs/data/site'
import { Link, useRouter } from '@/docs/router'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { PRESS_CLASS } from '@/lib/motion'
import { DocsFontTuner } from './DocsFontTuner'
import { GlazeLogo } from './GlazeLogo'

const TOP_NAV = [
  {
    label: '文档',
    to: '/docs',
    match: (p: string) =>
      p.startsWith('/docs') &&
      !p.startsWith('/docs/components') &&
      p !== '/docs/ai-agent',
  },
  { label: '组件', to: '/docs/components', match: (p: string) => p.startsWith('/docs/components') },
  { label: '图标', to: '/icons', match: (p: string) => p.startsWith('/icons') },
  { label: '卡片', to: '/cards', match: (p: string) => p.startsWith('/cards') },
  { label: '区块', to: '/blocks', match: (p: string) => p.startsWith('/blocks') },
  { label: '页面', to: '/pages', match: (p: string) => p.startsWith('/pages') },
  { label: 'AI Agent', to: '/docs/ai-agent', match: (p: string) => p === '/docs/ai-agent' },
]

// The ⌘K palette (cmdk + dialog) and its index are only fetched when search is first used.
const CommandSearch = React.lazy(() => import('./CommandSearch'))

let searchIndexPromise: Promise<SearchIndex> | null = null

function loadSearchIndex(): Promise<SearchIndex> {
  searchIndexPromise ??= fetch('/search-index.json')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json() as Promise<SearchIndex>
    })
    .catch((error) => {
      searchIndexPromise = null
      throw error
    })
  return searchIndexPromise
}

function preloadSearch() {
  void import('./CommandSearch')
  loadSearchIndex().catch(() => {})
}

export interface SiteHeaderProps {
  onOpenMobileMenu?: () => void
  showMobileMenuButton?: boolean
}

export function SiteHeader({ onOpenMobileMenu, showMobileMenuButton = false }: SiteHeaderProps) {
  const { pathname } = useRouter()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchMounted, setSearchMounted] = React.useState(false)
  const [searchIndex, setSearchIndex] = React.useState<SearchIndex | null>(null)

  const setSearch = React.useCallback((next: boolean) => {
    if (next) {
      setSearchMounted(true)
      loadSearchIndex().then(setSearchIndex, () => {})
    }
    setSearchOpen(next)
  }, [])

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
                aria-label="打开导航"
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
              <span className="font-glaze-display text-[16px] font-extrabold tracking-[-0.025em] text-glaze-sky-900">
                Glaze UI
              </span>
            </Link>
          </div>

          {/* Center: Borderless Floating White Capsule Navigation */}
          <nav
            aria-label="主导航"
            className="hidden items-center gap-0.5 rounded-full bg-glaze-n0 p-1 md:flex"
          >
            {TOP_NAV.map((item) => {
              const active = item.match(pathname)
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
              onPointerEnter={preloadSearch}
              onFocus={preloadSearch}
              className="inline-flex h-9.5 cursor-pointer items-center gap-2 rounded-full bg-glaze-n0 px-3.5 text-[13px] font-medium text-glaze-n600 transition-colors hover:bg-glaze-n100/80 hover:text-glaze-n900"
            >
              <MagnifyingGlass size={15} weight="bold" />
              <span className="hidden lg:inline">搜索</span>
              <span className="lg:hidden">搜索</span>
              <kbd className="hidden rounded-full bg-glaze-canvas px-2 py-0.5 font-glaze-mono text-[10.5px] font-bold text-glaze-n700 sm:inline">
                ⌘K
              </kbd>
            </button>

            <DocsFontTuner />

            <ThemeToggle className="h-9.5 w-9.5 bg-glaze-n0 hover:bg-glaze-n100/80" />

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 GitHub 仓库"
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
              title="给 AI 读的文档目录"
              className={cn(
                'hidden h-9.5 items-center gap-1.5 rounded-full bg-glaze-periwinkle-100 px-3.5 text-[12px] font-bold text-glaze-periwinkle-900 no-underline transition-colors hover:brightness-95 sm:inline-flex',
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
        {TOP_NAV.map((item) => {
          const active = item.match(pathname)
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
