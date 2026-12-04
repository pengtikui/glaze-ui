import * as React from 'react'
import {
  ArrowRight,
  BookOpen,
  Cube,
  House,
  Layout,
  Robot,
  Stack,
} from '@phosphor-icons/react'
import {
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import type { SearchIndex, SearchIndexItem } from '@/docs/data/site'
import { useRouter } from '@/docs/router'

type SearchItem = SearchIndexItem

export interface CommandSearchProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** `/search-index.json`, or `null` while it is still loading. */
  index: SearchIndex | null
}

const EMPTY_ITEMS: SearchItem[] = []

/**
 * ⌘K dialog. Loaded lazily by `SiteHeader` (which also owns the keyboard shortcut), so the
 * command palette and its index stay out of every page's initial bundle.
 */
export default function CommandSearch({ open, onOpenChange, index }: CommandSearchProps) {
  const { navigate } = useRouter()
  const [query, setQuery] = React.useState('')

  const groups = React.useMemo(() => {
    const by = (group: SearchItem['group']) =>
      index ? index.items.filter((item) => item.group === group) : EMPTY_ITEMS
    return {
      docs: by('文档'),
      components: by('组件'),
      cards: by('卡片'),
      blocks: by('Block'),
      pages: by('页面'),
    }
  }, [index])

  React.useEffect(() => {
    if (open) {
      setQuery('')
    }
  }, [open])

  const selectItem = (item: SearchItem) => {
    onOpenChange(false)
    if (item.external) {
      window.open(item.to, '_blank', 'noopener,noreferrer')
    } else {
      navigate(item.to)
    }
  }

  const iconFor = (group: SearchItem['group'], id: string) => {
    if (id === 'doc-ai') return <Robot size={15} className="text-glaze-periwinkle-500" />
    if (group === '文档') return <BookOpen size={15} className="text-glaze-sky-500" />
    if (group === '组件') return <Cube size={15} className="text-glaze-periwinkle-500" />
    if (group === '卡片') return <Stack size={15} className="text-glaze-aqua-500" />
    if (group === 'Block') return <Layout size={15} className="text-glaze-rose-500" />
    return <House size={15} className="text-glaze-peach-500" />
  }

  const hasQuery = query.trim().length > 0
  const visibleComponents = hasQuery ? groups.components : groups.components.slice(0, 5)
  const visibleCards = hasQuery ? groups.cards : groups.cards.slice(0, 4)
  const visibleBlocks = hasQuery ? groups.blocks : groups.blocks.slice(0, 4)
  const visiblePages = hasQuery ? groups.pages : groups.pages.slice(0, 5)

  const renderEntry = (item: SearchItem) => (
    <CommandItem
      key={item.id}
      value={`${item.title} ${item.subtitle}`}
      keywords={item.keywords}
      onSelect={() => selectItem(item)}
      className="justify-between gap-3"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-glaze-n0 shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
          {iconFor(item.group, item.id)}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-[14px] font-semibold">{item.title}</span>
          <span className="truncate text-[12px] text-glaze-n600">{item.subtitle}</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="rounded-full bg-glaze-n50 px-2 py-0.5 text-[11px] font-medium text-glaze-n700">
          {item.group}
        </span>
        <ArrowRight size={13} className="text-glaze-n500" />
      </div>
    </CommandItem>
  )

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="全局文档搜索"
      description="按关键字搜索 Glaze 文档、组件、卡片、Blocks 与完整页面"
    >
      <CommandInput
        autoFocus
        value={query}
        onValueChange={setQuery}
        placeholder="搜索文档、组件、卡片、Blocks 或页面..."
      />
      <CommandList className="max-h-[420px]">
        <CommandEmpty>
          {index ? `未找到与 “${query}” 匹配的内容` : '正在加载搜索索引…'}
        </CommandEmpty>

        <CommandGroup heading="文档">{groups.docs.map(renderEntry)}</CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={hasQuery ? '组件' : '常用组件'}>
          {visibleComponents.map(renderEntry)}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={hasQuery ? 'Blocks' : '精选 Blocks'}>
          {visibleBlocks.map(renderEntry)}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={hasQuery ? '页面' : '精选页面'}>
          {visiblePages.map(renderEntry)}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={hasQuery ? '卡片' : '热门卡片'}>
          {visibleCards.map(renderEntry)}
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ 切换 · Enter 打开 · Esc 关闭</span>
        {index && (
          <span>
            {index.counts.components} 组件 · {index.counts.cards} 卡片 · {index.counts.blocks} Blocks ·{' '}
            {index.counts.pages} 页面
          </span>
        )}
      </CommandFooter>
    </CommandDialog>
  )
}
