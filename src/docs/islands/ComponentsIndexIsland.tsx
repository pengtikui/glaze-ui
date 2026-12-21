import * as React from 'react'
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { COMPONENT_CATEGORIES, type ComponentSummary } from '@/docs/data/site'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'

export function ComponentsIndexIsland({
  components,
  locale = DEFAULT_LOCALE,
}: {
  components: ComponentSummary[]
  locale?: Locale
}) {
  const ui = getUi(locale)
  const [query, setQuery] = React.useState('')
  const q = query.trim().toLowerCase()

  return (
    <GlazeProviders pathname={localizePath('/docs/components', locale)} locale={locale}>
      <div className="flex flex-col gap-9">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-semibold tracking-[-0.015em] text-glaze-sky-900">
            {ui.componentsIndex.title}
          </h1>
          <div className="w-full sm:w-68">
            <InputGroup surface="white">
              <InputGroupAddon>
                <MagnifyingGlass size={16} />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.componentsIndex.searchPlaceholder}
              />
            </InputGroup>
          </div>
        </header>

        {COMPONENT_CATEGORIES.map((cat) => {
          const items = components.filter(
            (c) =>
              c.category === cat.id &&
              (!q ||
                c.title.toLowerCase().includes(q) ||
                c.cnTitle.toLowerCase().includes(q) ||
                c.slug.includes(q)),
          )
          if (items.length === 0) return null

          return (
            <section key={cat.id} id={`cat-${cat.id}`} className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between border-b border-glaze-n100 pb-2">
                <h2 className="m-0 font-glaze-display text-[18px] font-semibold text-glaze-n900">
                  {locale === 'en' ? cat.en : cat.title}
                </h2>
                <span className="text-[12px] font-semibold text-glaze-n600">{items.length}</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {items.map((c) => (
                  <a
                    key={c.slug}
                    href={localizePath(`/docs/components/${c.slug}`, locale)}
                    className="group flex items-center justify-between gap-3 rounded-[18px] bg-glaze-n0 px-4 py-3.5 no-underline transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="font-glaze-display text-[15px] font-semibold text-glaze-sky-900 group-hover:text-glaze-periwinkle-700">
                        {c.title}
                      </span>
                      {locale === 'zh-CN' && (
                        <span className="truncate text-[12px] text-glaze-n600">{c.cnTitle}</span>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <code className="hidden rounded bg-glaze-n25 px-1.5 py-0.5 font-glaze-mono text-[11px] text-glaze-n600 sm:inline">
                        @{c.slug}
                      </code>
                      <ArrowRight
                        size={14}
                        className="text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-periwinkle-700"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </GlazeProviders>
  )
}
