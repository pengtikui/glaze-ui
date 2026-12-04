import * as React from 'react'
import {
  ArrowSquareOut,
  Check,
  Copy,
  Info,
  MagnifyingGlass,
  TerminalWindow,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import { CliCommand } from '@/docs/components/CliCommand'
import { MiniThumb } from '@/docs/components/MiniThumb'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { PAGE_CATEGORIES, type PageDocMeta } from '@/docs/data/site'
import type { TileTone } from '@/lib/tokens'

export interface PagesIndexPageProps {
  pages: PageDocMeta[]
  hideHeader?: boolean
}

export function PagesIndexPage({ pages, hideHeader = false }: PagesIndexPageProps) {
  const toast = useToast()
  const [category, setCategory] = React.useState('all')
  const [query, setQuery] = React.useState('')
  const [copiedSlug, setCopiedSlug] = React.useState<string | null>(null)
  const [inspectPage, setInspectPage] = React.useState<PageDocMeta | null>(null)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return pages.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (
        q &&
        !(
          p.title.toLowerCase().includes(q) ||
          p.enTitle.toLowerCase().includes(q) ||
          p.slug.includes(q) ||
          p.badge.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.highlights.some((h) => h.toLowerCase().includes(q))
        )
      ) {
        return false
      }
      return true
    })
  }, [pages, category, query])

  const copyCli = (page: PageDocMeta) => {
    const cmd = `npx shadcn@latest add @glaze/${page.registryName}`
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopiedSlug(page.slug)
    toast({ title: `已复制 ${page.title} 安装命令`, description: cmd, status: 'normal' })
    window.setTimeout(() => setCopiedSlug((cur) => (cur === page.slug ? null : cur)), 1600)
  }

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1360px] flex-col gap-7 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
                  页面
                </h1>
                <span className="text-[14px] text-glaze-n600">
                  {filtered.length} / {pages.length} 个完整业务页面
                </span>
              </div>
              <p className="m-0 text-[13.5px] text-glaze-n700">
                新窗口全屏体验，或直接复制 CLI 命令安装。
              </p>
            </div>

            <div className="w-full sm:w-72">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索页面名称、场景或特性..."
                leadingIcon={<MagnifyingGlass size={16} />}
                surface="white"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PAGE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors',
                  category === cat.id
                    ? 'bg-glaze-sky-900 text-glaze-on-inverse'
                    : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </header>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-tile bg-glaze-n0 py-16 text-center">
            <span className="font-glaze-display text-[17px] font-extrabold text-glaze-sky-900">
              未找到匹配的页面
            </span>
            <span className="text-[13px] text-glaze-n600">
              尝试更换搜索关键词或切换顶部分类筛选
            </span>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((page) => {
              const tone = (page.tone as TileTone) || 'sky'
              const standaloneUrl = `/view/pages/${page.slug}`
              const cliText = `npx shadcn@latest add @glaze/${page.registryName}`
              const copied = copiedSlug === page.slug

              return (
                <article
                  key={page.slug}
                  className="group flex flex-col gap-4 rounded-tile bg-glaze-n0 p-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
                >
                  <a
                    href={standaloneUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block no-underline"
                    aria-label={`预览 ${page.title}`}
                  >
                    <MiniThumb slug={page.slug} tone={tone} />
                  </a>

                  <div className="flex items-center justify-between gap-3 px-1">
                    <a
                      href={standaloneUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-col gap-0.5 no-underline"
                    >
                      <h2 className="m-0 truncate font-glaze-display text-[17px] leading-snug font-extrabold text-glaze-sky-900 transition-colors group-hover:text-glaze-periwinkle-700">
                        {page.title}
                      </h2>
                      <span className="truncate font-glaze-mono text-[11.5px] font-medium text-glaze-n500">
                        {page.enTitle}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setInspectPage(page)}
                      title="查看安装与依赖详情"
                      aria-label={`查看 ${page.title} 安装与依赖详情`}
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-n25 text-glaze-n700 transition-colors hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900"
                    >
                      <Info size={15} weight="bold" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyCli(page)}
                      title="点击复制安装命令"
                      className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-full bg-glaze-n25 px-3.5 text-left transition-colors hover:bg-glaze-n150"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <TerminalWindow size={14} className="shrink-0 text-glaze-n500" />
                        <code className="truncate font-glaze-mono text-[11.5px] font-medium text-glaze-n900">
                          {cliText}
                        </code>
                      </span>
                      <span
                        className={cn(
                          'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                          copied
                            ? 'bg-glaze-mint-100 text-glaze-mint-700'
                            : 'bg-glaze-n0 text-glaze-n700',
                        )}
                      >
                        {copied ? <Check size={12} weight="bold" /> : <Copy size={12} />}
                        <span>{copied ? '已复制' : '复制'}</span>
                      </span>
                    </button>

                    <a
                      href={standaloneUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-glaze-sky-900 px-4 text-[13px] font-semibold text-glaze-on-inverse no-underline transition-colors hover:brightness-110"
                    >
                      <span>打开页面</span>
                      <ArrowSquareOut size={14} weight="bold" />
                    </a>
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </main>

      <Dialog
        open={Boolean(inspectPage)}
        onOpenChange={(open) => !open && setInspectPage(null)}
        maxWidth="640px"
        title={inspectPage ? `${inspectPage.index} · ${inspectPage.title}` : ''}
        description={inspectPage ? `${inspectPage.enTitle} · @glaze/${inspectPage.registryName}` : ''}
      >
        {inspectPage && (
          <div className="flex flex-col gap-5">
            <p className="m-0 text-[13.5px] leading-relaxed text-glaze-n700">
              {inspectPage.description}
            </p>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-bold text-glaze-n600">安装命令（支持切换包管理器）</span>
              <CliCommand command={`shadcn@latest add @glaze/${inspectPage.registryName}`} />
            </div>

            {inspectPage.registryDependencies.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold text-glaze-n600">
                  包含的 Registry 依赖 ({inspectPage.registryDependencies.length})
                </span>
                <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto rounded-inner bg-glaze-n25 p-3">
                  {inspectPage.registryDependencies.map((dep) => (
                    <code
                      key={dep}
                      className="rounded-full bg-glaze-n0 px-2.5 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-sky-900"
                    >
                      {dep}
                    </code>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-glaze-n150 pt-4">
              <a
                href={`/r/${inspectPage.registryName}.json`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12.5px] font-semibold text-glaze-periwinkle-700 no-underline hover:underline"
              >
                查看 Registry JSON ↗
              </a>

              <a
                href={`/view/pages/${inspectPage.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                <Button variant="primary" size="sm">
                  <span>全屏打开页面</span>
                  <ArrowSquareOut size={14} weight="bold" />
                </Button>
              </a>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
