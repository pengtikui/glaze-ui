import * as React from 'react'
import {
  ArrowSquareOut,
  Code,
  MagnifyingGlass,
  TerminalWindow,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useToast } from '@/components/ui/toast'
import { CliCommand } from '@/docs/components/CliCommand'
import { CodeBlock } from '@/docs/components/CodeBlock'
import { FilterPills } from '@/docs/components/FilterPills'
import { LinkButton } from '@/docs/components/LinkButton'
import { NoResults } from '@/docs/components/NoResults'
import { SiteCopyButton } from '@/docs/components/SiteCopyButton'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { SiteDialogContent } from '@/docs/components/SiteOverlays'
import { CARD_DOMAIN_CATEGORIES, type CardSummary } from '@/docs/data/site'
import type { CardPreviewRenderers } from '@/docs/examples/card-previews'
import { pickLocale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useRevealHash } from '@/docs/lib/reveal-hash'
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

  const resetFilters = () => {
    setDomain('all')
    setSize('all')
    setQuery('')
  }
  useRevealHash((id) => cards.some((card) => card.slug === id), resetFilters)

  const cardLabel = (c: CardSummary) => pickLocale(locale, c.cnName, c.enName || c.componentName)

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1340px] flex-col gap-7 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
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
            <FilterPills
              value={domain}
              onValueChange={setDomain}
              aria-label={ui.common.filterAriaLabel}
              options={CARD_DOMAIN_CATEGORIES.map((cat) => ({
                value: cat.id,
                label: pickLocale(locale, cat.title, cat.en),
              }))}
            />

            <SegmentedControl
              size="sm"
              value={size}
              onValueChange={setSize}
              aria-label={ui.cardsIndex.sizeAriaLabel}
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

        {filtered.length === 0 && (
          <NoResults title={ui.cardsIndex.empty} onReset={resetFilters} />
        )}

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
                    <span className="rounded-thumb bg-glaze-n0 px-1.5 py-0.5 font-glaze-mono text-2xs font-medium text-glaze-n700">
                      {card.code}
                    </span>
                    <span className="truncate text-sm font-semibold text-glaze-n900">
                      {cardLabel(card)}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <SiteCopyButton
                      value={`npx shadcn@latest add @glaze/${card.slug}`}
                      toastTitle={ui.common.copiedCommandToast}
                      title={`npx shadcn@latest add @glaze/${card.slug}`}
                      aria-label={ui.common.copyCommandAria}
                      icon={<TerminalWindow size={13} weight="bold" />}
                      label={<span className="max-sm:hidden">CLI</span>}
                      copiedLabel={<span className="max-sm:hidden">CLI</span>}
                      className="h-7 gap-1 bg-glaze-n0 px-2.5 text-2xs text-glaze-n700 [--glaze-hit-size:32px]"
                    />
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => setInspectCard(card)}
                      title={ui.cardsIndex.sourceTitle}
                      aria-label={ui.cardsIndex.sourceAria(cardLabel(card))}
                      className="size-7 bg-glaze-n0 text-glaze-n700 [--glaze-hit-size:32px]"
                    >
                      <Code size={13} weight="bold" />
                    </Button>
                    <LinkButton
                      href={`/view/cards/${card.slug}${locale === 'en' ? '?lang=en' : ''}`}
                      external
                      variant="secondary"
                      size="icon"
                      title={ui.common.openInNewTab}
                      aria-label={ui.cardsIndex.openAria(cardLabel(card))}
                      className="size-7 bg-glaze-n0 text-glaze-n700 [--glaze-hit-size:32px]"
                    >
                      <ArrowSquareOut size={13} weight="bold" />
                    </LinkButton>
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
        <SiteDialogContent className="max-w-[760px]">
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
                  <div className="overflow-hidden rounded-inner border border-glaze-n150">
                    <Table density="compact" className="text-xs">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Prop</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Default</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {inspectSource.props.map((p) => (
                          <TableRow key={p.name}>
                            <TableCell className="font-glaze-mono font-medium text-glaze-accent-700">
                              {p.name}
                              {p.required ? '*' : '?'}
                            </TableCell>
                            <TableCell className="font-glaze-mono text-glaze-sky-700">{p.type}</TableCell>
                            <TableCell className="font-glaze-mono text-glaze-n700">
                              {p.defaultValue || '—'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}

                <CodeBlock
                  highlightedHtml={inspectSource?.html}
                  language="tsx"
                  filename={`components/cards/${inspectCard.slug}.tsx`}
                  maxHeight={340}
                />

                <div className="flex items-center justify-end">
                  <LinkButton
                    href={`/r/${inspectCard.slug}.json`}
                    external
                    variant="ghost"
                    size="sm"
                    className="text-glaze-accent-700"
                  >
                    Registry JSON
                    <ArrowSquareOut size={13} weight="bold" />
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
