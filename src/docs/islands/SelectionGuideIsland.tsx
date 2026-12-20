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

interface SelectionGuideIslandProps {
  guide: SelectionGuideDoc
  titleToSlug: Record<string, string>
}

/**
 * Turn component names mentioned inside `avoidWhen` (e.g. `Combobox`, `AlertDialog`, `TopologyCanvas`)
 * into clickable links to `/docs/components/<slug>`.
 */
function renderLinkedCopy(text: string, titleToSlug: Record<string, string>, regex: RegExp | null) {
  if (!regex) return text
  const parts = text.split(regex)
  return parts.map((part, idx) => {
    const slug = titleToSlug[part]
    if (!slug) return <React.Fragment key={idx}>{part}</React.Fragment>
    return (
      <a
        key={idx}
        href={`/docs/components/${slug}`}
        className="font-glaze-mono text-[12px] font-semibold text-glaze-periwinkle-700 underline decoration-glaze-periwinkle-300 underline-offset-2 hover:text-glaze-sky-900"
      >
        {part}
      </a>
    )
  })
}

export function SelectionGuideIsland({ guide, titleToSlug }: SelectionGuideIslandProps) {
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
                item.avoidWhen.toLowerCase().includes(q),
            )
        return { ...g, items }
      })
      .filter((g) => g.items.length > 0)
  }, [guide.groups, activeGroup, q])

  const matchedCount = filteredGroups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <GlazeProviders pathname="/docs/selection-guide">
      <div className="flex flex-col gap-9">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-semibold tracking-[-0.015em] text-glaze-sky-900">
                选型对照
              </h1>
              <span className="text-[14px] text-glaze-n600">
                {guide.groups.length} 组 · {totalItems} 个组件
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
                  placeholder="搜组件或场景，如 多选、审批、目标线"
                />
              </InputGroup>
            </div>
          </div>

          {/* Group filter pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按分组筛选">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                activeGroup === 'all'
                  ? 'bg-glaze-inverse text-glaze-on-inverse'
                  : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900'
              }`}
            >
              全部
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
                  {g.title}
                </button>
              )
            })}
          </div>
        </header>

        {matchedCount === 0 ? (
          <EmptyState surface="soft" size="md">
            <EmptyStateTitle>没有匹配的选型条目</EmptyStateTitle>
            <EmptyStateDescription>换个关键词或重置分组筛选。</EmptyStateDescription>
            <EmptyStateActions>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setActiveGroup('all')
                }}
              >
                重置筛选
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
                      {group.title}
                    </h2>
                    <span className="hidden text-[12px] text-glaze-n600 sm:inline">
                      {group.enTitle}
                    </span>
                  </div>
                  <span className="rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[11px] font-semibold text-glaze-n600">
                    {group.items.length}
                  </span>
                </div>

                <div className="overflow-hidden rounded-[22px] bg-glaze-n0">
                  <div className="hidden grid-cols-[190px_minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-glaze-n100 px-5 py-2.5 text-[11px] font-semibold text-glaze-n600 md:grid">
                    <span>组件</span>
                    <span>何时选用</span>
                    <span>换别的组件</span>
                  </div>

                  <div className="divide-y divide-glaze-n100">
                    {group.items.map((item) => (
                      <div
                        key={item.slug}
                        className="grid grid-cols-1 gap-2.5 px-5 py-3.5 transition-colors hover:bg-glaze-n25/70 md:grid-cols-[190px_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-4"
                      >
                        <a
                          href={`/docs/components/${item.slug}`}
                          className="group inline-flex items-baseline gap-1.5 no-underline"
                        >
                          <span className="font-glaze-display text-[14px] font-semibold text-glaze-sky-900 group-hover:text-glaze-periwinkle-700">
                            {item.title}
                          </span>
                          <span className="text-[12px] text-glaze-n600">{item.cnTitle}</span>
                          <ArrowRight
                            size={12}
                            className="shrink-0 self-center text-glaze-n500 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-glaze-periwinkle-700 group-hover:opacity-100"
                          />
                        </a>

                        <div className="flex items-start gap-2 text-[13px] leading-relaxed text-glaze-n800">
                          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-glaze-mint-500" />
                          <span>{item.bestFor}</span>
                        </div>

                        <div className="flex items-start gap-2 text-[13px] leading-relaxed text-glaze-n700">
                          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-glaze-peach-500" />
                          <span>{renderLinkedCopy(item.avoidWhen, titleToSlug, linkRegex)}</span>
                        </div>
                      </div>
                    ))}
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
              键盘与减动效约定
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
                    {contract.surface}
                  </h3>
                  {(contract.components.length > 0 || contract.blockSlugs.length > 0) && (
                    <div className="flex flex-wrap gap-1.5">
                      {contract.components.map((c) => (
                        <a
                          key={c.slug}
                          href={`/docs/components/${c.slug}`}
                          className="inline-flex items-center rounded-full bg-glaze-periwinkle-100 px-2 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-periwinkle-900 no-underline hover:opacity-80"
                        >
                          {c.title}
                        </a>
                      ))}
                      {contract.blockSlugs.map((slug) => (
                        <a
                          key={slug}
                          href={`/blocks#${slug}`}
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
                  <p className="m-0 text-glaze-n800">{contract.keyboard}</p>
                  <p className="m-0 text-glaze-n600">{contract.reducedMotion}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlazeProviders>
  )
}
