import * as React from 'react'
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { SelectionGuideDoc } from '@/docs/data/site'
import { DEFAULT_LOCALE, localizePath, pickLocale, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'

interface SelectionGuideIslandProps {
  guide: SelectionGuideDoc
  titleToSlug: Record<string, string>
  locale?: Locale
}

/**
 * Turn component names mentioned inside `avoidWhen` (e.g. `Combobox`, `AlertDialog`, `TopologyCanvas`)
 * into clickable links to `/<locale>/docs/components/<slug>`.
 */
function renderLinkedCopy(
  text: string,
  titleToSlug: Record<string, string>,
  regex: RegExp | null,
  locale: Locale,
) {
  if (!regex) return text
  const parts = text.split(regex)
  return parts.map((part, idx) => {
    const slug = titleToSlug[part]
    if (!slug) return <React.Fragment key={idx}>{part}</React.Fragment>
    return (
      <a
        key={idx}
        href={localizePath(`/docs/components/${slug}`, locale)}
        className="font-glaze-mono text-[12px] font-semibold text-glaze-periwinkle-700 underline decoration-glaze-periwinkle-300 underline-offset-2 hover:text-glaze-sky-900"
      >
        {part}
      </a>
    )
  })
}

export function SelectionGuideIsland({
  guide,
  titleToSlug,
  locale = DEFAULT_LOCALE,
}: SelectionGuideIslandProps) {
  const ui = getUi(locale)
  const [query, setQuery] = React.useState('')
  const [activeGroup, setActiveGroup] = React.useState<string>('all')

  const totalItems = React.useMemo(
    () => guide.groups.reduce((sum, g) => sum + g.items.length, 0),
    [guide.groups],
  )

  const linkRegex = React.useMemo(() => {
    const titles = Object.keys(titleToSlug).sort((a, b) => b.length - a.length)
    if (titles.length === 0) return null
    const escaped = titles.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    return new RegExp(`(?<![A-Za-z0-9])(${escaped.join('|')})(?![A-Za-z0-9])`, 'g')
  }, [titleToSlug])

  const q = query.trim().toLowerCase()

  const filteredGroups = React.useMemo(() => {
    return guide.groups
      .filter((g) => activeGroup === 'all' || g.id === activeGroup)
      .map((g) => {
        if (!q) return g
        const groupMatch =
          g.title.toLowerCase().includes(q) || g.enTitle.toLowerCase().includes(q)
        const items = groupMatch
          ? g.items
          : g.items.filter(
              (item) =>
                item.title.toLowerCase().includes(q) ||
                item.cnTitle.toLowerCase().includes(q) ||
                item.slug.includes(q) ||
                item.bestFor.toLowerCase().includes(q) ||
                (item.bestForEn?.toLowerCase().includes(q) ?? false) ||
                item.avoidWhen.toLowerCase().includes(q) ||
                (item.avoidWhenEn?.toLowerCase().includes(q) ?? false),
            )
        return { ...g, items }
      })
      .filter((g) => g.items.length > 0)
  }, [guide.groups, activeGroup, q])

  const matchedCount = filteredGroups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <GlazeProviders pathname={localizePath('/docs/selection-guide', locale)} locale={locale}>
      <div className="flex flex-col gap-9">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-semibold tracking-[-0.015em] text-glaze-sky-900">
                {ui.selectionGuide.title}
              </h1>
              <span className="text-[14px] text-glaze-n600">
                {ui.selectionGuide.subtitle(guide.groups.length, totalItems)}
              </span>
            </div>

            <div className="w-full sm:w-72">
              <InputGroup surface="white">
                <InputGroupAddon>
                  <MagnifyingGlass size={16} />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={ui.selectionGuide.searchPlaceholder}
                />
              </InputGroup>
            </div>
          </div>

          {/* Group filter pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={ui.selectionGuide.filterAriaLabel}>
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                activeGroup === 'all'
                  ? 'bg-glaze-inverse text-glaze-on-inverse'
                  : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900'
              }`}
            >
              {ui.common.all}
            </button>
            {guide.groups.map((g) => {
              const active = activeGroup === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveGroup(g.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                    active
                      ? 'bg-glaze-inverse text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900'
                  }`}
                >
                  {locale === 'en' ? g.enTitle : g.title}
                </button>
              )
            })}
          </div>
        </header>

        {matchedCount === 0 ? (
          <EmptyState surface="soft" size="md">
            <EmptyStateTitle>{ui.selectionGuide.emptyTitle}</EmptyStateTitle>
            <EmptyStateDescription>{ui.selectionGuide.emptyDescription}</EmptyStateDescription>
            <EmptyStateActions>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setActiveGroup('all')
                }}
              >
                {ui.selectionGuide.resetFilters}
              </Button>
            </EmptyStateActions>
          </EmptyState>
        ) : (
          <div className="flex flex-col gap-9">
            {filteredGroups.map((group) => (
              <section key={group.id} id={group.id} className="flex scroll-mt-24 flex-col gap-3">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <h2 className="m-0 font-glaze-display text-[20px] font-semibold text-glaze-n900">
                      {locale === 'en' ? group.enTitle : group.title}
                    </h2>
                    {locale === 'zh-CN' && (
                      <span className="hidden text-[12px] text-glaze-n600 sm:inline">
                        {group.enTitle}
                      </span>
                    )}
                  </div>
                  <span className="rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[11px] font-semibold text-glaze-n600">
                    {group.items.length}
                  </span>
                </div>

                <div className="overflow-hidden rounded-[22px] bg-glaze-n0">
                  <div className="hidden grid-cols-[190px_minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-glaze-n100 px-5 py-2.5 text-[11px] font-semibold text-glaze-n600 md:grid">
                    <span>{ui.selectionGuide.colComponent}</span>
                    <span>{ui.selectionGuide.colBestFor}</span>
                    <span>{ui.selectionGuide.colAvoidWhen}</span>
                  </div>

                  <div className="divide-y divide-glaze-n100">
                    {group.items.map((item) => {
                      const bestFor = pickLocale(locale, item.bestFor, item.bestForEn)
                      const avoidWhen = pickLocale(locale, item.avoidWhen, item.avoidWhenEn)
                      return (
                        <div
                          key={item.slug}
                          className="grid grid-cols-1 gap-2.5 px-5 py-3.5 transition-colors hover:bg-glaze-n25/70 md:grid-cols-[190px_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-4"
                        >
                          <a
                            href={localizePath(`/docs/components/${item.slug}`, locale)}
                            className="group inline-flex items-baseline gap-1.5 no-underline"
                          >
                            <span className="font-glaze-display text-[14px] font-semibold text-glaze-sky-900 group-hover:text-glaze-periwinkle-700">
                              {item.title}
                            </span>
                            {locale === 'zh-CN' && (
                              <span className="text-[12px] text-glaze-n600">{item.cnTitle}</span>
                            )}
                            <ArrowRight
                              size={12}
                              className="shrink-0 self-center text-glaze-n500 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-glaze-periwinkle-700 group-hover:opacity-100"
                            />
                          </a>

                          <div className="flex items-start gap-2 text-[13px] leading-relaxed text-glaze-n800">
                            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-glaze-mint-500" />
                            <span>{bestFor}</span>
                          </div>

                          <div className="flex items-start gap-2 text-[13px] leading-relaxed text-glaze-n700">
                            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-glaze-peach-500" />
                            <span>{renderLinkedCopy(avoidWhen, titleToSlug, linkRegex, locale)}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Runtime Keyboard & Reduced-Motion Contracts */}
        <section id="runtime-contracts" className="flex scroll-mt-24 flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="m-0 font-glaze-display text-[20px] font-semibold text-glaze-n900">
              {ui.selectionGuide.contractsHeading}
            </h2>
            <span className="rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[11px] font-semibold text-glaze-n600">
              {guide.contracts.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.contracts.map((contract) => (
              <div
                key={contract.id}
                className="flex flex-col gap-3.5 rounded-[22px] bg-glaze-n0 p-5"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 font-glaze-display text-[15px] font-semibold text-glaze-sky-900">
                    {pickLocale(locale, contract.surface, contract.surfaceEn)}
                  </h3>
                  {(contract.components.length > 0 || contract.blockSlugs.length > 0) && (
                    <div className="flex flex-wrap gap-1.5">
                      {contract.components.map((c) => (
                        <a
                          key={c.slug}
                          href={localizePath(`/docs/components/${c.slug}`, locale)}
                          className="inline-flex items-center rounded-full bg-glaze-periwinkle-100 px-2 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-periwinkle-900 no-underline hover:opacity-80"
                        >
                          {c.title}
                        </a>
                      ))}
                      {contract.blockSlugs.map((slug) => (
                        <a
                          key={slug}
                          href={localizePath(`/blocks#${slug}`, locale)}
                          className="inline-flex items-center rounded-full bg-glaze-sky-100 px-2 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-sky-900 no-underline hover:opacity-80"
                        >
                          {slug}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {contract.keys.map((k) => (
                    <Kbd key={k} variant="raised" size="sm">
                      {k}
                    </Kbd>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5 border-t border-glaze-n100 pt-3 text-[13px] leading-relaxed">
                  <p className="m-0 text-glaze-n800">
                    {pickLocale(locale, contract.keyboard, contract.keyboardEn)}
                  </p>
                  <p className="m-0 text-glaze-n600">
                    {pickLocale(locale, contract.reducedMotion, contract.reducedMotionEn)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlazeProviders>
  )
}
