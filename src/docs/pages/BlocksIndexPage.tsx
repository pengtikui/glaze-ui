import * as React from 'react'
import {
  ArrowSquareOut,
  Desktop,
  DeviceMobile,
  DeviceTablet,
  MagnifyingGlass,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { CliCommand } from '@/docs/components/CliCommand'
import { CodeBlock } from '@/docs/components/CodeBlock'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { BLOCK_CATEGORIES, type BlockSummary } from '@/docs/data/site'
import { BLOCK_PREVIEW_RENDERERS } from '@/docs/examples/block-previews'
import { useSource } from '@/docs/lib/source'
import type { Hue } from '@/lib/tokens'

type ViewportMode = 'desktop' | 'tablet' | 'mobile'

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: '100%',
  tablet: '820px',
  mobile: '410px',
}

function BlockShowcaseItem({ block }: { block: BlockSummary }) {
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const [viewport, setViewport] = React.useState<ViewportMode>('desktop')
  const renderBlock = BLOCK_PREVIEW_RENDERERS[block.slug]
  const standaloneUrl = `/view/blocks/${block.slug}`
  // Prerendered, highlighted source is only fetched once the 源码 tab is opened.
  const source = useSource('blocks', tab === 'code' ? block.slug : null)

  return (
    <section
      id={block.slug}
      className="flex scroll-mt-24 flex-col gap-3.5"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="m-0 font-glaze-display text-[21px] font-extrabold text-glaze-sky-900">
              {block.title}
            </h2>
            <HueTag hue={(block.tone as Hue) || 'periwinkle'} size="xs">
              {block.exportName}
            </HueTag>
          </div>
          <p className="m-0 text-[13.5px] text-glaze-n700">{block.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            value={tab}
            onValueChange={setTab}
            listClassName="bg-glaze-n100"
            options={[
              { value: 'preview', label: '预览' },
              { value: 'code', label: '源码' },
            ]}
          />

          {tab === 'preview' && (
            <div className="hidden items-center rounded-full bg-glaze-n100 p-1 sm:inline-flex">
              {(
                [
                  { id: 'desktop', icon: Desktop, label: '桌面' },
                  { id: 'tablet', icon: DeviceTablet, label: '平板' },
                  { id: 'mobile', icon: DeviceMobile, label: '手机' },
                ] as const
              ).map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => setViewport(item.id)}
                    className={cn(
                      'inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-full transition-colors',
                      viewport === item.id
                        ? 'bg-glaze-n0 text-glaze-sky-900 shadow-[0_1px_2px_rgba(16,24,40,0.08)]'
                        : 'text-glaze-n600 hover:text-glaze-n900',
                    )}
                  >
                    <Icon size={14} weight="bold" />
                  </button>
                )
              })}
            </div>
          )}

          <a
            href={standaloneUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-glaze-inverse px-3.5 text-[12px] font-semibold text-glaze-on-inverse no-underline transition-colors hover:bg-glaze-inverse-hover"
          >
            <span>独立打开</span>
            <ArrowSquareOut size={13} weight="bold" />
          </a>
        </div>
      </div>

      <CliCommand command={`shadcn@latest add @glaze/${block.slug}`} compact />

      {tab === 'preview' ? (
        viewport === 'desktop' ? (
          <div className="rounded-[32px] bg-glaze-n100/75 p-4 sm:p-6">
            {renderBlock ? renderBlock() : null}
          </div>
        ) : (
          <div className="flex justify-center overflow-x-auto rounded-[32px] bg-glaze-n100/75 p-4 sm:p-6">
            <iframe
              key={`${standaloneUrl}-${viewport}`}
              src={standaloneUrl}
              title={block.title}
              style={{ width: VIEWPORT_WIDTH[viewport], height: 640 }}
              className="max-w-full rounded-[24px] border border-glaze-n100 bg-glaze-canvas transition-[width] duration-200"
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
  hideHeader?: boolean
}

export function BlocksIndexPage({ blocks, hideHeader = false }: BlocksIndexPageProps) {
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
          b.description.toLowerCase().includes(q)
        )
      ) {
        return false
      }
      return true
    })
  }, [blocks, category, query])

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1340px] flex-col gap-10 px-4 pt-9 pb-24 sm:px-6">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
                  Blocks
                </h1>
                <span className="text-[14px] text-glaze-n600">
                  {filtered.length} / {blocks.length} 个复合业务区块
                </span>
              </div>
              <p className="m-0 text-[13.5px] text-glaze-n700">
                组合组件与卡片封装的通用业务区块，可直接嵌入页面。
              </p>
            </div>

            <div className="w-full sm:w-68">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索 Block 名称或能力..."
                leadingIcon={<MagnifyingGlass size={16} />}
                surface="white"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {BLOCK_CATEGORIES.map((cat) => (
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

        <div className="flex flex-col gap-14">
          {filtered.map((block) => (
            <BlockShowcaseItem key={block.slug} block={block} />
          ))}
        </div>
      </main>
    </div>
  )
}
