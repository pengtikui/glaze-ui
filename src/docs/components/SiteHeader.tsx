import * as React from 'react'
import { GithubLogo, List, MagnifyingGlass, Robot } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SITE_CONFIG } from '@/docs/data/catalog'
import { Link, useRouter } from '@/docs/router'
import { PRESS_CLASS } from '@/lib/motion'
import { CommandSearch } from './CommandSearch'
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
  { label: 'Blocks', to: '/blocks', match: (p: string) => p.startsWith('/blocks') },
  { label: '页面', to: '/pages', match: (p: string) => p.startsWith('/pages') },
  { label: 'AI Agent', to: '/docs/ai-agent', match: (p: string) => p === '/docs/ai-agent' },
]

export interface SiteHeaderProps {
  onOpenMobileMenu?: () => void
  showMobileMenuButton?: boolean
}

export function SiteHeader({ onOpenMobileMenu, showMobileMenuButton = false }: SiteHeaderProps) {
  const { pathname } = useRouter()
  const [searchOpen, setSearchOpen] = React.useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#F2F4F8]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Brand Lockup */}
          <div className="flex shrink-0 items-center gap-2.5">
            {showMobileMenuButton && (
              <button
                type="button"
                onClick={onOpenMobileMenu}
                aria-label="打开文档导航"
                className={cn(
                  'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1B1F27] transition-colors hover:bg-[#E8EBF0] lg:hidden',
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
              <span className="font-glaze-display text-[16px] font-extrabold tracking-[-0.025em] text-[#123A5C]">
                Glaze UI
              </span>
            </Link>
          </div>

          {/* Center: Borderless Floating White Capsule Navigation */}
          <nav
            aria-label="主导航"
            className="hidden items-center gap-0.5 rounded-full bg-white p-1 md:flex"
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
                      ? 'bg-[#123A5C] text-white'
                      : 'text-[#5B6170] hover:bg-[#F2F4F8] hover:text-[#1B1F27]',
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
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9.5 cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 text-[13px] font-medium text-[#6B7280] transition-colors hover:bg-[#E8EBF0]/80 hover:text-[#1B1F27]"
            >
              <MagnifyingGlass size={15} weight="bold" />
              <span className="hidden lg:inline">搜索组件...</span>
              <span className="lg:hidden">搜索</span>
              <kbd className="hidden rounded-full bg-[#F2F4F8] px-2 py-0.5 font-glaze-mono text-[10.5px] font-bold text-[#5B6170] sm:inline">
                ⌘K
              </kbd>
            </button>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 GitHub 仓库"
              title="GitHub: pengtikui/glaze-ui"
              className={cn(
                'inline-flex h-9.5 w-9.5 items-center justify-center rounded-full bg-white text-[#1B1F27] no-underline transition-colors hover:bg-[#E8EBF0]/80 hover:text-[#123A5C]',
                PRESS_CLASS,
              )}
            >
              <GithubLogo size={17} weight="bold" />
            </a>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              title="打开机器可读 llms.txt 索引"
              className={cn(
                'hidden h-9.5 items-center gap-1.5 rounded-full bg-[#E4E6FD] px-3.5 text-[12px] font-bold text-[#262B7A] no-underline transition-colors hover:bg-[#D6DAFB] sm:inline-flex',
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
      <div className="flex items-center gap-1.5 overflow-x-auto bg-[#F2F4F8] px-4 pb-2.5 md:hidden">
        {TOP_NAV.map((item) => {
          const active = item.match(pathname)
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold no-underline transition-colors',
                active ? 'bg-[#123A5C] text-white' : 'bg-white text-[#5B6170]',
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
