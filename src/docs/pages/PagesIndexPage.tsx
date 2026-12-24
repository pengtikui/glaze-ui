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
import { useCopyToClipboard } from '@/components/ui/copy-button'
import {
  Dialog,
  DialogBody,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import { CliCommand } from '@/docs/components/CliCommand'
import { MiniThumb } from '@/docs/components/MiniThumb'
import { FilterPills } from '@/docs/components/FilterPills'
import { LinkButton } from '@/docs/components/LinkButton'
import { NoResults } from '@/docs/components/NoResults'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { SiteDialogContent } from '@/docs/components/SiteOverlays'
import { PAGE_CATEGORIES, type PageDocMeta } from '@/docs/data/site'
import { pickLocale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'
import type { TileTone } from '@/lib/tokens'

export interface PagesIndexPageProps {
  pages: PageDocMeta[]
  hideHeader?: boolean
}

/** The whole row copies the command; the badge on the right shows the result. */
function CopyCommandRow({ command }: { command: string }) {
  const toast = useToast()
  const ui = getUi(useLocale())
  const { copied, failed, copy } = useCopyToClipboard()

  return (
    <Button
      variant="secondary"
      onClick={async () => {
        const result = await copy(command)
        if (result.ok) {
          toast({ title: ui.common.copiedCommandToast, description: command, status: 'normal' })
        }
      }}
      className="w-full justify-between bg-glaze-n25 px-3.5 hover:bg-glaze-n50"
    >
      <span className="flex min-w-0 items-center gap-2">
        <TerminalWindow size={14} className="shrink-0 text-glaze-n500" />
        <code className="truncate font-glaze-mono text-xs font-medium text-glaze-n900">{command}</code>
      </span>
      <HueTag
        aria-live="polite"
        tone={copied || failed ? 'soft' : 'neutral'}
        hue={failed ? 'coral' : 'mint'}
        size="xs"
        className={cn('shrink-0 text-2xs', !copied && !failed && 'bg-glaze-n0')}
      >
        {copied ? <Check size={12} weight="bold" /> : <Copy size={12} />}
        {copied ? ui.common.copied : failed ? ui.common.copyFailed : ui.common.copy}
      </HueTag>
    </Button>
  )
}

export function PagesIndexPage({ pages, hideHeader = false }: PagesIndexPageProps) {
  const locale = useLocale()
  const ui = getUi(locale)
  const [category, setCategory] = React.useState('all')
  const [query, setQuery] = React.useState('')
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
          (p.badgeEn?.toLowerCase().includes(q) ?? false) ||
          p.description.toLowerCase().includes(q) ||
          (p.descriptionEn?.toLowerCase().includes(q) ?? false) ||
          p.highlights.some((h) => h.toLowerCase().includes(q)) ||
          (p.highlightsEn?.some((h) => h.toLowerCase().includes(q)) ?? false)
        )
      ) {
        return false
      }
      return true
    })
  }, [pages, category, query])

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1360px] flex-col gap-7 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
                  {ui.pagesIndex.title}
                </h1>
              </div>
            </div>

            <div className="w-full sm:w-72">
              <InputGroup surface="white">
                <InputGroupAddon>
                  <MagnifyingGlass size={16} />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={ui.pagesIndex.searchPlaceholder}
                />
              </InputGroup>
            </div>
          </div>

          <FilterPills
            value={category}
            onValueChange={setCategory}
            aria-label={ui.common.filterAriaLabel}
            options={PAGE_CATEGORIES.map((cat) => ({
              value: cat.id,
              label: pickLocale(locale, cat.title, cat.en),
            }))}
          />
        </header>

        {filtered.length === 0 ? (
          <NoResults
            title={ui.pagesIndex.empty}
            onReset={() => {
              setCategory('all')
              setQuery('')
            }}
          />
        ) : (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((page) => {
              const tone = (page.tone as TileTone) || 'accent'
              const standaloneUrl = `/view/pages/${page.slug}${locale === 'en' ? '?lang=en' : ''}`
              const displayTitle = pickLocale(locale, page.title, page.enTitle)
              const displaySub = locale === 'en' ? `@glaze/${page.registryName}` : page.enTitle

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
                    aria-label={ui.pagesIndex.previewAria(displayTitle)}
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
                      <h2 className="m-0 truncate font-glaze-display text-base leading-snug font-semibold text-glaze-n900 transition-colors group-hover:text-glaze-accent-700">
                        {displayTitle}
                      </h2>
                      <span className="truncate font-glaze-mono text-xs font-medium text-glaze-n600">
                        {displaySub}
                      </span>
                    </a>

                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => setInspectPage(page)}
                      title={ui.common.details}
                      aria-label={ui.pagesIndex.detailsAria(displayTitle)}
                      className="size-8 bg-glaze-n25 text-glaze-n700"
                    >
                      <Info size={15} weight="bold" />
                    </Button>
                  </div>

                  <div className="mt-auto flex flex-col gap-2.5">
                    <CopyCommandRow command={`npx shadcn@latest add @glaze/${page.registryName}`} />

                    <LinkButton href={standaloneUrl} external className="w-full gap-1.5">
                      {ui.common.preview}
                      <ArrowSquareOut size={14} weight="bold" />
                    </LinkButton>
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </main>

      <Dialog open={Boolean(inspectPage)} onOpenChange={(open) => !open && setInspectPage(null)}>
        <SiteDialogContent className="max-w-[640px]">
          <DialogHeader>
            <DialogTitle>
              {inspectPage ? `${inspectPage.index} · ${pickLocale(locale, inspectPage.title, inspectPage.enTitle)}` : ''}
            </DialogTitle>
            <DialogDescription>
              {inspectPage
                ? locale === 'en'
                  ? `@glaze/${inspectPage.registryName}`
                  : `${inspectPage.enTitle} · @glaze/${inspectPage.registryName}`
                : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            {inspectPage && (
              <div className="flex flex-col gap-5">
                <p className="m-0 text-sm leading-relaxed text-glaze-n700">
                  {pickLocale(locale, inspectPage.description, inspectPage.descriptionEn)}
                </p>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-glaze-n600">{ui.common.install}</span>
                  <CliCommand command={`shadcn@latest add @glaze/${inspectPage.registryName}`} />
                </div>

                {inspectPage.registryDependencies.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-glaze-n600">
                      {ui.common.dependencies(inspectPage.registryDependencies.length)}
                    </span>
                    <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto rounded-inner bg-glaze-n25 p-3">
                      {inspectPage.registryDependencies.map((dep) => (
                        <code
                          key={dep}
                          className="rounded-full bg-glaze-n0 px-2.5 py-0.5 font-glaze-mono text-2xs font-medium text-glaze-n800"
                        >
                          {dep}
                        </code>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-glaze-n150 pt-4">
                  <LinkButton
                    href={`/r/${inspectPage.registryName}.json`}
                    external
                    variant="ghost"
                    size="sm"
                    className="-ml-3 text-glaze-accent-700"
                  >
                    Registry JSON
                    <ArrowSquareOut size={13} weight="bold" />
                  </LinkButton>

                  <LinkButton
                    href={`/view/pages/${inspectPage.slug}${locale === 'en' ? '?lang=en' : ''}`}
                    external
                    size="sm"
                  >
                    {ui.common.preview}
                    <ArrowSquareOut size={14} weight="bold" />
                  </LinkButton>
                </div>
              </div>
            )}
          </DialogBody>
        </SiteDialogContent>
      </Dialog>
    </div>
  )
}
