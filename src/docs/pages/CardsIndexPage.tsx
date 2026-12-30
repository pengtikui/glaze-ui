import * as React from 'react'
import {
  ArrowSquareOutIcon,
  CheckIcon,
  CodeIcon,
  MagnifyingGlassIcon,
  TerminalWindowIcon,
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
import { SiteDialogContent } from '@/docs/components/SiteOverlays'
import { CARD_DOMAIN_CATEGORIES, type CardSummary } from '@/docs/data/site'
import type { CardPreview, CardPreviewContext } from '@/docs/examples/types'
import { pickLocale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { type PreviewStore, useNearViewport } from '@/docs/lib/lazy-previews'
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
  /** Built from `CARD_PREVIEW_LOADERS`, or from its English twin on the English page. */
  previews: PreviewStore<CardPreview>
}

/** Cards prerendered into the page: the first screens. The rest load as they scroll into reach. */
const EAGER_CARD_COUNT = 12

function CardPreviewView({
  slug,
  previews,
  context,
}: {
  slug: string
  previews: PreviewStore<CardPreview>
  context: CardPreviewContext
}) {
  return previews.use(slug)?.(context) ?? null
}

/**
 * One grid cell. Cells past the first screens start as a label over a blank card; their buttons
 * and preview are added when the cell comes near the viewport.
 */
function CardCell({
  card,
  eager,
  previews,
  context,
  onInspect,
}: {
  card: CardSummary
  eager: boolean
  previews: PreviewStore<CardPreview>
  context: CardPreviewContext
  onInspect: (card: CardSummary) => void
}) {
  const locale = useLocale()
  const ui = getUi(locale)
  const [ref, near] = useNearViewport<HTMLDivElement>(eager)
  const label = pickLocale(locale, card.cnName, card.enName || card.componentName)
  const placeholder = <div aria-busy="true" className="min-h-50 rounded-tile border border-glaze-hairline bg-glaze-n0" />

  return (
    <div
      ref={ref}
      id={card.slug}
      className={cn('flex min-w-0 flex-col gap-2', SIZE_GRID_CLASS[card.size])}
    >
      <div className="flex min-h-7 items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="rounded-thumb bg-glaze-n0 px-1.5 py-0.5 font-glaze-mono text-2xs font-medium text-glaze-n700">
            {card.code}
          </span>
          <span className="truncate text-sm font-semibold text-glaze-n900">
            {label}
          </span>
        </div>

        {near && (
          <div className="flex shrink-0 items-center gap-1">
            <SiteCopyButton
              value={`npx shadcn@latest add @glaze/${card.slug}`}
              toastTitle={ui.common.copiedCommandToast}
              title={`npx shadcn@latest add @glaze/${card.slug}`}
              aria-label={`CLI ${ui.common.copyCommandAria}`}
              className="h-7 gap-1 bg-glaze-n0 px-2.5 text-2xs text-glaze-n700 [--glaze-hit-size:32px]"
            >
              {(status) =>
                status === 'failed' ? undefined : (
                  <>
                    {status === 'copied' ? (
                      <CheckIcon size={13} weight="bold" />
                    ) : (
                      <TerminalWindowIcon size={13} weight="bold" />
                    )}
                    <span className="max-sm:hidden">CLI</span>
                  </>
                )
              }
            </SiteCopyButton>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => onInspect(card)}
              title={ui.cardsIndex.sourceTitle}
              aria-label={ui.cardsIndex.sourceAria(label)}
              className="size-7 bg-glaze-n0 text-glaze-n700 [--glaze-hit-size:32px]"
            >
              <CodeIcon size={13} weight="bold" />
            </Button>
            <LinkButton
              href={`/view/cards/${card.slug}${locale === 'en' ? '?lang=en' : ''}`}
              external
              variant="secondary"
              size="icon"
              title={ui.common.openInNewTab}
              aria-label={ui.cardsIndex.openAria(label)}
              className="size-7 bg-glaze-n0 text-glaze-n700 [--glaze-hit-size:32px]"
            >
              <ArrowSquareOutIcon size={13} weight="bold" />
            </LinkButton>
          </div>
        )}
      </div>

      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col [&>*]:w-full [&>*]:flex-1',
          SIZE_HEIGHT_CLASS[card.size],
        )}
      >
        {near ? (
          <React.Suspense fallback={placeholder}>
            <CardPreviewView slug={card.slug} previews={previews} context={context} />
          </React.Suspense>
        ) : (
          placeholder
        )}
      </div>
    </div>
  )
}

export function CardsIndexPage({ cards, previews }: CardsIndexPageProps) {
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

  const eagerSlugs = React.useMemo(
    () => new Set(cards.slice(0, EAGER_CARD_COUNT).map((card) => card.slug)),
    [cards],
  )
  const previewContext = React.useMemo(
    () => ({ toast, demoSwitch, setDemoSwitch }),
    [toast, demoSwitch],
  )

  return (
    <div className="bg-glaze-canvas text-glaze-n900">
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
                  <MagnifyingGlassIcon size={16} />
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
          {filtered.map((card) => (
            <CardCell
              key={card.slug}
              card={card}
              eager={eagerSlugs.has(card.slug)}
              previews={previews}
              context={previewContext}
              onInspect={setInspectCard}
            />
          ))}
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
                    <ArrowSquareOutIcon size={13} weight="bold" />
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
