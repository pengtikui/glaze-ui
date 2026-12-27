import * as React from 'react'
import {
  ArrowRightIcon,
  BookOpenIcon,
  CubeIcon,
  HouseIcon,
  LayoutIcon,
  RobotIcon,
  StackIcon,
} from '@phosphor-icons/react'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogDescription,
  CommandDialogTitle,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { CommandDialogContent as CommandDialogContentEn } from '@/components/ui/command.en'
import { HueTag } from '@/components/ui/hue-tag'
import type { SearchGroupKey, SearchIndex, SearchIndexItem } from '@/docs/data/site'
import { getUi } from '@/docs/i18n/ui'
import { useRouter } from '@/docs/router'

type SearchItem = SearchIndexItem

export interface CommandSearchProps {
  open: boolean
  returnFocus: React.RefObject<HTMLElement | null>
  onOpenChange: (open: boolean) => void
  /** `/<locale>/search-index.json`, or `null` while it is still loading. */
  index: SearchIndex | null
}

const EMPTY_ITEMS: SearchItem[] = []

/**
 * ⌘K dialog. Loaded lazily by `HeaderActionsIsland` (which also owns the keyboard shortcut), so the
 * command palette and its index stay out of every page's initial bundle.
 */
export default function CommandSearch({ open, onOpenChange, index, returnFocus }: CommandSearchProps) {
  const { navigate, locale } = useRouter()
  const ui = getUi(locale)
  const [query, setQuery] = React.useState('')
  // The close button's label is part of the component, so the English page uses the English copy.
  const DialogContent = locale === 'en' ? CommandDialogContentEn : CommandDialogContent

  const groups = React.useMemo(() => {
    const by = (group: SearchGroupKey) =>
      index ? index.items.filter((item) => item.group === group) : EMPTY_ITEMS
    return {
      docs: by('docs'),
      components: by('components'),
      cards: by('cards'),
      blocks: by('blocks'),
      pages: by('pages'),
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

  const iconFor = (group: SearchGroupKey, id: string) => {
    if (id === 'doc-ai') return <RobotIcon size={15} className="text-glaze-n600" />
    if (group === 'docs') return <BookOpenIcon size={15} className="text-glaze-n600" />
    if (group === 'components') return <CubeIcon size={15} className="text-glaze-n600" />
    if (group === 'cards') return <StackIcon size={15} className="text-glaze-n600" />
    if (group === 'blocks') return <LayoutIcon size={15} className="text-glaze-n600" />
    return <HouseIcon size={15} className="text-glaze-n600" />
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
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-item bg-glaze-n0 shadow-glaze-subtle">
          {iconFor(item.group, item.id)}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium">{item.title}</span>
          <span className="truncate text-xs text-glaze-n600">{item.subtitle}</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <HueTag tone="neutral" size="xs" className="text-2xs">
          {ui.search.groups[item.group]}
        </HueTag>
        <ArrowRightIcon size={13} className="text-glaze-n500" />
      </div>
    </CommandItem>
  )

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent finalFocus={returnFocus}>
        <CommandDialogTitle>{ui.search.title}</CommandDialogTitle>
        <CommandDialogDescription>{ui.search.description}</CommandDialogDescription>
        <Command loop>
          <CommandInput
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder={ui.search.placeholder}
          />
          <CommandList className="max-h-[420px]">
            <CommandEmpty>
              {index ? ui.search.empty(query) : ui.search.loading}
            </CommandEmpty>

            <CommandGroup heading={ui.search.groups.docs}>{groups.docs.map(renderEntry)}</CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={ui.search.groups.components}>
              {visibleComponents.map(renderEntry)}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={ui.search.groups.blocks}>
              {visibleBlocks.map(renderEntry)}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={ui.search.groups.pages}>
              {visiblePages.map(renderEntry)}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={ui.search.groups.cards}>
              {visibleCards.map(renderEntry)}
            </CommandGroup>
          </CommandList>
          <CommandFooter>
            <span>{ui.search.footerHint}</span>
            {index && <span>{ui.search.footerCounts(index.counts)}</span>}
          </CommandFooter>
        </Command>
      </DialogContent>
    </CommandDialog>
  )
}
