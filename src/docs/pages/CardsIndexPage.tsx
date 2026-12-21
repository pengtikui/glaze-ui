import * as React from 'react'
import {
  ArrowSquareOut,
  Check,
  Code,
  Copy,
  MagnifyingGlass,
  TerminalWindow,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { CliCommand } from '@/docs/components/CliCommand'
import { CodeBlock } from '@/docs/components/CodeBlock'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { CARD_DOMAIN_CATEGORIES, type CardSummary } from '@/docs/data/site'
import type { CardPreviewRenderers } from '@/docs/examples/card-previews'
import { pickLocale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useSource } from '@/docs/lib/source'
import { useLocale } from '@/docs/router'

type SizeFilter = 'all' | 's' | 'w' | 't' | 'l' | 'f'

const SIZE_GRID_CLASS: Record<CardSummary['size'], string> = {
  s: 'col-span-1',
  w: 'col-span-1 sm:col-span-2',
  t: 'col-span-1',
  l: 'col-span-1 sm:col-span-2',
  f: 'col-span-1 sm:col-span-2 lg:col-span-4',
}

const SIZE_HEIGHT_CLASS: Record<CardSummary['size'], string> = {
  s: 'min-h-50',
  w: 'min-h-50',
  t: 'min-h-104',
  l: 'min-h-104',
  f: '',
}

export interface CardsIndexPageProps {
  /** Trimmed catalog rows from the build-time catalog (no source code / prop tables). */
  cards: CardSummary[]
  hideHeader?: boolean
  /** `CARD_PREVIEW_RENDERERS` from `card-previews` or its English twin `card-previews.en`. */
  renderers: CardPreviewRenderers
}

export function CardsIndexPage({ cards, hideHeader = false, renderers }: CardsIndexPageProps) {
  const toast = useToast()
  const locale = useLocale()
  const ui = getUi(locale)
  const [domain, setDomain] = React.useState<string>('all')
  const [size, setSize] = React.useState<SizeFilter>('all')
  const [query, setQuery] = React.useState('')
  const [demoSwitch, setDemoSwitch] = React.useState(true)
  const [inspectCard, setInspectCard] = React.useState<CardSummary | null>(null)
  // Source + prop table are prerendered per card and fetched when the dialog opens.
  const inspectSource = useSource('cards', inspectCard?.slug ?? null)
  const [copiedSlug, setCopiedSlug] = React.useState<string | null>(null)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return cards.filter((c) => {
      if (domain !== 'all' && c.domain !== domain) return false
      if (size !== 'all' && c.size !== size) return false
      if (
        q &&
        !(
          c.code.toLowerCase().includes(q) ||
          c.slug.includes(q) ||
          c.componentName.toLowerCase().includes(q) ||
          c.cnName.toLowerCase().includes(q) ||
          (c.enName?.toLowerCase().includes(q) ?? false) ||
          c.slots.toLowerCase().includes(q) ||
          (c.slotsEn?.toLowerCase().includes(q) ?? false)
        )
      ) {
        return false
      }
      return true
    })
  }, [cards, domain, size, query])

  const copyCli = (slug: string) => {
    const cmd = `npx shadcn@latest add @glaze/${slug}`
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopiedSlug(slug)
    toast({ title: ui.common.copiedCommandToast, description: cmd, status: 'normal' })
    window.setTimeout(() => setCopiedSlug(null), 1500)
  }

  const cardLabel = (c: CardSummary) => pickLocale(locale, c.cnName, c.enName || c.componentName)

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1340px] flex-col gap-7 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-semibold tracking-[-0.015em] text-glaze-sky-900">
                  {ui.cardsIndex.title}
                </h1>
              </div>
            </div>
            <div className="w-full sm:w-68">
              <InputGroup surface="white">
                <InputGroupAddon>
                  <MagnifyingGlass size={16} />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={ui.cardsIndex.searchPlaceholder}
                />
              </InputGroup>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CARD_DOMAIN_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setDomain(cat.id)}
                  className={cn(
                    'cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors',
                    domain === cat.id
                      ? 'bg-glaze-sky-900 text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
                  )}
                >
                  {locale === 'en' ? cat.en : cat.title}
                </button>
              ))}
            </div>

            <SegmentedControl
              size="sm"
              value={size}
              onValueChange={setSize}
              className="bg-glaze-n100"
              options={[
                { value: 'all', label: ui.cardsIndex.allSizes },
                { value: 's', label: 'S' },
                { value: 'w', label: 'W' },
                { value: 't', label: 'T' },
                { value: 'l', label: 'L' },
                { value: 'f', label: 'F' },
              ]}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((card) => {
            const renderPreview = renderers[card.slug]
            return (
              <div
                key={card.slug}
                id={card.slug}
                className={cn('flex min-w-0 flex-col gap-2', SIZE_GRID_CLASS[card.size])}
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="rounded-md bg-glaze-n0 px-1.5 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-sky-900">
                      {card.code}
                    </span>
                    <span className="truncate text-[13px] font-bold text-glaze-n900">
                      {cardLabel(card)}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => copyCli(card.slug)}
                      title={`npx shadcn@latest add @glaze/${card.slug}`}
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-glaze-n0 px-2.5 text-[11px] font-semibold text-glaze-n700 transition-colors hover:bg-glaze-inverse hover:text-glaze-on-inverse"
                    >
                      {copiedSlug === card.slug ? <Check size={12} weight="bold" /> : <TerminalWindow size={12} />}
                      <span className="hidden sm:inline">CLI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectCard(card)}
                      title={ui.cardsIndex.sourceTitle}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-n0 text-glaze-n700 transition-colors hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900"
                    >
                      <Code size={13} weight="bold" />
                    </button>
                    <a
                      href={`/view/cards/${card.slug}${locale === 'en' ? '?lang=en' : ''}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={ui.common.openInNewTab}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-glaze-n0 text-glaze-n700 no-underline transition-colors hover:bg-glaze-sky-100 hover:text-glaze-sky-900"
                    >
                      <ArrowSquareOut size={13} weight="bold" />
                    </a>
                  </div>
                </div>

                <div
                  className={cn(
                    'flex min-w-0 flex-1 flex-col [&>*]:w-full [&>*]:flex-1',
                    SIZE_HEIGHT_CLASS[card.size],
                  )}
                >
                  {renderPreview ? renderPreview({ toast, demoSwitch, setDemoSwitch }) : null}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      <Dialog open={Boolean(inspectCard)} onOpenChange={(open) => !open && setInspectCard(null)}>
        <DialogContent className="max-w-[760px]">
          <DialogHeader>
            <DialogTitle>{inspectCard ? `${inspectCard.code} ${cardLabel(inspectCard)}` : ''}</DialogTitle>
            <DialogDescription>
              {inspectCard
                ? `@glaze/${inspectCard.slug} · ${pickLocale(locale, inspectCard.slots, inspectCard.slotsEn)}`
                : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            {inspectCard && (
              <div className="flex max-h-[70vh] flex-col gap-4 overflow-y-auto pr-1">
                <CliCommand command={`shadcn@latest add @glaze/${inspectCard.slug}`} />

                {inspectSource && inspectSource.props.length > 0 && (
                  <div className="overflow-x-auto rounded-[16px] border border-glaze-n150">
                    <table className="w-full border-collapse text-left text-[12px]">
                      <thead>
                        <tr className="border-b border-glaze-n150 bg-glaze-n25 text-glaze-n600">
                          <th className="px-3 py-2">Prop</th>
                          <th className="px-3 py-2">Type</th>
                          <th className="px-3 py-2">Default</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-glaze-n50">
                        {inspectSource.props.map((p) => (
                          <tr key={p.name}>
                            <td className="px-3 py-2 font-glaze-mono font-semibold text-glaze-periwinkle-700">
                              {p.name}
                              {p.required ? '*' : '?'}
                            </td>
                            <td className="px-3 py-2 font-glaze-mono text-glaze-sky-700">{p.type}</td>
                            <td className="px-3 py-2 font-glaze-mono text-glaze-n700">
                              {p.defaultValue || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <CodeBlock
                  highlightedHtml={inspectSource?.html}
                  language="tsx"
                  filename={`components/cards/${inspectCard.slug}.tsx`}
                  maxHeight={340}
                />

                <div className="flex items-center justify-end">
                  <a
                    href={`/r/${inspectCard.slug}.json`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-glaze-periwinkle-700 no-underline hover:underline"
                  >
                    <Copy size={12} />
                    <span>Registry JSON</span>
                  </a>
                </div>
              </div>
            )}
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  )
}
