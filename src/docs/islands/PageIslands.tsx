import * as React from 'react'
import { ArrowRight, ArrowSquareOut, Check, Copy, FileText, MagnifyingGlass } from '@phosphor-icons/react'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import { ComponentPreview } from '@/docs/components/ComponentPreview'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { COMPONENT_CATEGORIES, COMPONENTS_LIST } from '@/docs/data/catalog'
import { COMPONENT_DEMOS } from '@/docs/examples/component-demos'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'
import { FoundationsPage } from '@/docs/pages/FoundationsContent'
import { IconsIndexPage } from '@/docs/pages/IconsIndexPage'
import { PagesIndexPage } from '@/docs/pages/PagesIndexPage'
import {
  StandaloneBlockViewPage,
  StandaloneCardViewPage,
  StandalonePageViewPage,
} from '@/docs/pages/StandaloneViewPage'

export function FoundationsIsland() {
  return (
    <GlazeProviders pathname="/docs/foundations">
      <FoundationsPage hideHeader />
    </GlazeProviders>
  )
}

export function IconsIndexIsland() {
  return (
    <GlazeProviders pathname="/icons">
      <IconsIndexPage hideHeader />
    </GlazeProviders>
  )
}

export function AiEndpointsIsland() {
  const endpoints = [
    { title: '/llms.txt', tag: '目录索引', href: '/llms.txt' },
    { title: '/llms-full.txt', tag: '全量参考', href: '/llms-full.txt' },
    { title: '/r/registry.json', tag: 'Registry 清单', href: '/r/registry.json' },
    { title: '/llms/cards.md', tag: '卡片目录 MD', href: '/llms/cards.md' },
    { title: '/llms/blocks.md', tag: 'Blocks MD', href: '/llms/blocks.md' },
    { title: '/llms/pages.md', tag: '页面目录 MD', href: '/llms/pages.md' },
  ]
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {endpoints.map((ep) => (
        <a
          key={ep.title}
          href={ep.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 rounded-[18px] bg-glaze-n0 px-4 py-3.5 no-underline transition-transform hover:-translate-y-0.5"
        >
          <span className="inline-flex items-center gap-2 font-glaze-mono text-[13px] font-bold text-glaze-sky-900">
            <FileText size={15} className="text-glaze-periwinkle-500" />
            {ep.title}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-glaze-periwinkle-50 px-2.5 py-0.5 text-[11px] font-semibold text-glaze-periwinkle-700">
            {ep.tag}
            <ArrowSquareOut size={12} />
          </span>
        </a>
      ))}
    </div>
  )
}

export function ComponentsIndexIsland() {
  const [query, setQuery] = React.useState('')
  const q = query.trim().toLowerCase()

  return (
    <GlazeProviders pathname="/docs/components">
      <div className="flex flex-col gap-9">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
              组件
            </h1>
            <span className="text-[14px] text-glaze-n600">{COMPONENTS_LIST.length} 个基础组件与图表</span>
          </div>
          <div className="w-full sm:w-68">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="筛选组件..."
              leadingIcon={<MagnifyingGlass size={16} />}
              surface="white"
            />
          </div>
        </header>

        {COMPONENT_CATEGORIES.map((cat) => {
          const items = COMPONENTS_LIST.filter(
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
                <h2 className="m-0 font-glaze-display text-[18px] font-extrabold text-glaze-n900">
                  {cat.title}
                </h2>
                <span className="text-[12px] font-semibold text-glaze-n500">{items.length}</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {items.map((c) => (
                  <a
                    key={c.slug}
                    href={`/docs/components/${c.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-[18px] bg-glaze-n0 px-4 py-3.5 no-underline transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="font-glaze-display text-[15px] font-extrabold text-glaze-sky-900 group-hover:text-glaze-periwinkle-700">
                        {c.title}
                      </span>
                      <span className="truncate text-[12px] text-glaze-n600">{c.cnTitle}</span>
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

function CopyMarkdownButtonInner({ slug, variant = 'pill' }: { slug: string; variant?: 'pill' | 'link' }) {
  const toast = useToast()
  const [copiedMd, setCopiedMd] = React.useState(false)

  const handleCopyMarkdown = async () => {
    try {
      const res = await fetch(`/llms/components/${slug}.md`)
      const text = await res.text()
      await navigator.clipboard?.writeText(text)
      setCopiedMd(true)
      toast({ title: '已复制 Markdown', status: 'normal' })
      window.setTimeout(() => setCopiedMd(false), 1600)
    } catch {
      toast({ title: '复制失败', status: 'warning' })
    }
  }

  if (variant === 'link') {
    return (
      <button
        type="button"
        onClick={handleCopyMarkdown}
        className="flex cursor-pointer items-center gap-1.5 py-1 text-left text-[12px] font-medium text-glaze-n700 hover:text-glaze-sky-900"
      >
        {copiedMd ? <Check size={13} className="text-glaze-mint-700" /> : <Copy size={13} />}
        <span>{copiedMd ? '已复制 MD' : '复制 Markdown'}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCopyMarkdown}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 py-1 text-[12px] font-semibold text-glaze-n900 transition-colors hover:bg-glaze-n100"
    >
      {copiedMd ? <Check size={13} weight="bold" className="text-glaze-mint-700" /> : <Copy size={13} />}
      <span>Markdown</span>
    </button>
  )
}

export function CopyMarkdownButtonIsland(props: { slug: string; variant?: 'pill' | 'link' }) {
  return (
    <GlazeProviders pathname={`/docs/components/${props.slug}`}>
      <CopyMarkdownButtonInner {...props} />
    </GlazeProviders>
  )
}

export function ComponentDemoIsland({
  slug,
  exampleId,
  highlightedCodeHtml,
}: {
  slug: string
  exampleId?: string
  highlightedCodeHtml?: string
}) {
  const group = COMPONENT_DEMOS[slug]
  if (!group) return null

  const demo = exampleId
    ? group.examples.find((ex) => ex.id === exampleId)
    : group.hero
  if (!demo) return null

  return (
    <GlazeProviders pathname={`/docs/components/${slug}`}>
      <ComponentPreview
        code={demo.code}
        highlightedCodeHtml={highlightedCodeHtml}
        filename={exampleId ? `${slug}-${exampleId}.tsx` : `${slug}-demo.tsx`}
        minHeight={demo.minHeight ?? 180}
        align={demo.align ?? 'center'}
        surface={demo.surface ?? 'white'}
      >
        {demo.render()}
      </ComponentPreview>
    </GlazeProviders>
  )
}

export function CardsIndexIsland() {
  return (
    <GlazeProviders pathname="/cards">
      <CardsIndexPage hideHeader />
    </GlazeProviders>
  )
}

export function BlocksIndexIsland() {
  return (
    <GlazeProviders pathname="/blocks">
      <BlocksIndexPage hideHeader />
    </GlazeProviders>
  )
}

export function PagesIndexIsland() {
  return (
    <GlazeProviders pathname="/pages">
      <PagesIndexPage hideHeader />
    </GlazeProviders>
  )
}

export function StandaloneCardIsland({ slug }: { slug: string }) {
  return (
    <GlazeProviders pathname={`/view/cards/${slug}`}>
      <StandaloneCardViewPage slug={slug} />
    </GlazeProviders>
  )
}

export function StandaloneBlockIsland({ slug }: { slug: string }) {
  return (
    <GlazeProviders pathname={`/view/blocks/${slug}`}>
      <StandaloneBlockViewPage slug={slug} />
    </GlazeProviders>
  )
}

export function StandalonePageIsland({ slug }: { slug: string }) {
  return (
    <GlazeProviders pathname={`/view/pages/${slug}`}>
      <StandalonePageViewPage slug={slug} />
    </GlazeProviders>
  )
}
