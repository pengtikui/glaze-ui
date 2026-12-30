import * as React from 'react'
import {
  ArrowSquareOutIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'
import { CliCommand } from '@/docs/components/CliCommand'
import { CodeBlock } from '@/docs/components/CodeBlock'
import { FilterPills } from '@/docs/components/FilterPills'
import { LinkButton } from '@/docs/components/LinkButton'
import { NoResults } from '@/docs/components/NoResults'
import { BLOCK_CATEGORIES, type BlockSummary } from '@/docs/data/site'
import { pickLocale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { type PreviewStore, useNearViewport } from '@/docs/lib/lazy-previews'
import { useRevealHash } from '@/docs/lib/reveal-hash'
import { useSource } from '@/docs/lib/source'
import { useLocale } from '@/docs/router'
import type { Hue } from '@/lib/tokens'

type ViewportMode = 'desktop' | 'tablet' | 'mobile'

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: '100%',
  tablet: '820px',
  mobile: '410px',
}

type BlockPreviews = PreviewStore<React.ComponentType>

/** Blocks prerendered into the page: the first screen. The rest load as they scroll into reach. */
const EAGER_BLOCK_COUNT = 2

/** Props for blocks that would otherwise read the clock: prerendered and hydrated output must agree. */
const PREVIEW_PROPS: Record<string, Record<string, unknown>> = {
  'gantt-block': { today: new Date(2026, 10, 19) },
}

function BlockPreviewView({ slug, previews }: { slug: string; previews: BlockPreviews }) {
  const Block = previews.use(slug) as React.ComponentType<Record<string, unknown>> | undefined
  return Block ? <Block {...PREVIEW_PROPS[slug]} /> : null
}

/**
 * One block. Blocks past the first screen start as a title over a blank panel; their toolbar and
 * preview are added when the block comes near the viewport.
 */
function BlockShowcaseItem({
  block,
  eager,
  previews,
}: {
  block: BlockSummary
  eager: boolean
  previews: BlockPreviews
}) {
  const locale = useLocale()
  const ui = getUi(locale)
  const [ref, near] = useNearViewport<HTMLElement>(eager)
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const [viewport, setViewport] = React.useState<ViewportMode>('desktop')
  const placeholder = <div aria-busy="true" className="min-h-120 rounded-tile border border-glaze-hairline bg-glaze-n0" />
  const standaloneUrl = `/view/blocks/${block.slug}${locale === 'en' ? '?lang=en' : ''}`
  // Prerendered, highlighted source is only fetched once the source tab is opened.
  const source = useSource('blocks', tab === 'code' ? block.slug : null)
  const displayTitle = pickLocale(locale, block.title, block.enTitle)

  return (
    <section ref={ref} id={block.slug} className="flex scroll-mt-24 flex-col gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
            {displayTitle}
          </h2>
          <HueTag hue={(block.tone as Hue) || 'accent'} size="xs">
            {block.exportName}
          </HueTag>
        </div>

        {near && (
          <div className="flex flex-wrap items-center gap-2">
            <SegmentedControl
              size="sm"
              value={tab}
              onValueChange={setTab}
              className="bg-glaze-n100"
              options={[
                { value: 'preview', label: ui.common.preview },
                { value: 'code', label: ui.common.source },
              ]}
            />

            {tab === 'preview' && (
              <SegmentedControl
                size="sm"
                value={viewport}
                onValueChange={setViewport}
                className="hidden bg-glaze-n100 sm:inline-flex"
              >
                {(
                  [
                    { id: 'desktop', icon: DesktopIcon, label: ui.blocksIndex.viewportDesktop },
                    { id: 'tablet', icon: DeviceTabletIcon, label: ui.blocksIndex.viewportTablet },
                    { id: 'mobile', icon: DeviceMobileIcon, label: ui.blocksIndex.viewportMobile },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon
                  return (
                    <SegmentedControlItem
                      key={item.id}
                      value={item.id}
                      title={item.label}
                      aria-label={item.label}
                      className="w-8 px-0"
                    >
                      <Icon size={14} weight="bold" />
                    </SegmentedControlItem>
                  )
                })}
              </SegmentedControl>
            )}

            <LinkButton href={standaloneUrl} external size="sm" className="gap-1.5">
              {ui.common.openInNewTab}
              <ArrowSquareOutIcon size={13} weight="bold" />
            </LinkButton>
          </div>
        )}
      </div>

      {near && <CliCommand command={`shadcn@latest add @glaze/${block.slug}`} compact />}

      {!near ? (
        <div className="rounded-tile bg-glaze-n100/75 p-4 sm:p-6">{placeholder}</div>
      ) : tab === 'preview' ? (
        viewport === 'desktop' ? (
          <div className="rounded-tile bg-glaze-n100/75 p-4 sm:p-6">
            <React.Suspense fallback={placeholder}>
              <BlockPreviewView slug={block.slug} previews={previews} />
            </React.Suspense>
          </div>
        ) : (
          <div className="flex justify-center overflow-x-auto rounded-tile bg-glaze-n100/75 p-4 sm:p-6">
            <iframe
              key={`${standaloneUrl}-${viewport}`}
              src={standaloneUrl}
              title={displayTitle}
              style={{ width: VIEWPORT_WIDTH[viewport], height: 640 }}
              className="max-w-full rounded-tile border border-glaze-n100 bg-glaze-canvas transition-[width] duration-200"
            />
          </div>
        )
      ) : (
        <CodeBlock
          highlightedHtml={source?.html}
          language="tsx"
          filename={`components/blocks/${block.slug}.tsx`}
          maxHeight={480}
        />
      )}
    </section>
  )
}

export interface BlocksIndexPageProps {
  /** Trimmed catalog rows from the build-time catalog (no source code / prop tables). */
  blocks: BlockSummary[]
  /** Built from `BLOCK_LOADERS`, or from its English twin on the English page. */
  previews: BlockPreviews
}

export function BlocksIndexPage({ blocks, previews }: BlocksIndexPageProps) {
  const locale = useLocale()
  const ui = getUi(locale)
  const [category, setCategory] = React.useState('all')
  const [query, setQuery] = React.useState('')

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return blocks.filter((b) => {
      if (category !== 'all' && b.category !== category) return false
      if (
        q &&
        !(
          b.title.toLowerCase().includes(q) ||
          b.enTitle.toLowerCase().includes(q) ||
          b.slug.includes(q) ||
          b.description.toLowerCase().includes(q) ||
          (b.descriptionEn?.toLowerCase().includes(q) ?? false)
        )
      ) {
        return false
      }
      return true
    })
  }, [blocks, category, query])

  const resetFilters = () => {
    setCategory('all')
    setQuery('')
  }
  useRevealHash((id) => blocks.some((block) => block.slug === id), resetFilters)

  const eagerSlugs = React.useMemo(
    () => new Set(blocks.slice(0, EAGER_BLOCK_COUNT).map((block) => block.slug)),
    [blocks],
  )

  return (
    <div className="bg-glaze-canvas text-glaze-n900">
      <main className="mx-auto flex max-w-[1340px] flex-col gap-10 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
                  {ui.blocksIndex.title}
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
                  placeholder={ui.blocksIndex.searchPlaceholder}
                />
              </InputGroup>
            </div>
          </div>

          <FilterPills
            value={category}
            onValueChange={setCategory}
            aria-label={ui.common.filterAriaLabel}
            options={BLOCK_CATEGORIES.map((cat) => ({
              value: cat.id,
              label: pickLocale(locale, cat.title, cat.en),
            }))}
          />
        </header>

        {filtered.length === 0 && (
          <NoResults title={ui.blocksIndex.empty} onReset={resetFilters} />
        )}

        <div className="flex flex-col gap-14">
          {filtered.map((block) => (
            <BlockShowcaseItem
              key={block.slug}
              block={block}
              eager={eagerSlugs.has(block.slug)}
              previews={previews}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
