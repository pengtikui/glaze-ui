# OverflowList

> Single row that folds the items that do not fit into a +N button.

- Install: `npx shadcn@latest add @glaze/overflow-list`
- Import from: `@/components/ui/overflow-list`
- Exports: `OverflowList`, `OverflowListCount`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/popover`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/overflow-list.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/overflow-list-demo.json

## Usage

```tsx
import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['Fresh food', 'Urgent', 'Cold chain', 'East warehouse', 'Cash on delivery', 'Invoice needed', 'Returning customer']

export function Example() {
  return (
    <div className="w-75">
      <OverflowList items={TAGS}>{(tag) => <HueTag size="sm">{tag}</HueTag>}</OverflowList>
    </div>
  )
}
```

## Examples

### Fold the middle of a path

collapseFrom="middle" folds the items after the first one. Set minVisible to 2 to keep both ends.

```tsx
import { CaretRightIcon } from '@phosphor-icons/react'
import { OverflowList } from '@/components/ui/overflow-list'

const PATH = ['Projects', '2026', 'Autumn launch', 'Packaging', 'Version 3', 'Print files']

export function Example() {
  return (
    <nav aria-label="File location" className="w-72">
      <OverflowList items={PATH} collapseFrom="middle" minVisible={2} className="gap-1">
        {(name, index) => (
          <span className="inline-flex items-center gap-1 text-sm">
            {index > 0 && <CaretRightIcon size={14} className="shrink-0 text-glaze-n500 rtl:-scale-x-100" />}
            <a href="/files" className="truncate px-1 text-glaze-n600">
              {name}
            </a>
          </span>
        )}
      </OverflowList>
    </nav>
  )
}
```

### Fold into a menu

renderOverflow receives the folded items, ready for a Menu.

```tsx
import { ArchiveIcon, CopyIcon, DownloadSimpleIcon, FolderSimpleIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'

const ACTIONS = [
  { id: 'copy', label: 'Copy', icon: <CopyIcon size={16} /> },
  { id: 'move', label: 'Move', icon: <FolderSimpleIcon size={16} /> },
  { id: 'share', label: 'Share', icon: <ShareNetworkIcon size={16} /> },
  { id: 'download', label: 'Download', icon: <DownloadSimpleIcon size={16} /> },
  { id: 'archive', label: 'Archive', icon: <ArchiveIcon size={16} /> },
]

export function Example() {
  return (
    <div className="w-64">
      <OverflowList
        items={ACTIONS}
        itemToKey={(action) => action.id}
        renderOverflow={(hidden) => (
          <Menu>
            <MenuTrigger
              render={<OverflowListCount count={hidden.length} className="h-8 px-3" />}
            />
            <MenuContent align="end">
              {hidden.map((action) => (
                <MenuItem key={action.id}>
                  {action.icon}
                  {action.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
      >
        {(action) => (
          <Button variant="secondary" size="sm">
            {action.icon}
            {action.label}
          </Button>
        )}
      </OverflowList>
    </div>
  )
}
```

### Too narrow for one item

The last item kept in the row shrinks. With minVisible={0}, only +N is left.

```tsx
import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['Shanghai Pudong Airport cargo area', 'Urgent']

export function Example() {
  return (
    <div className="flex w-32 flex-col gap-3">
      <OverflowList items={TAGS}>
        {(tag) => <HueTag size="sm" className="block">{tag}</HueTag>}
      </OverflowList>
      <OverflowList items={TAGS} minVisible={0}>
        {(tag) => <HueTag size="sm">{tag}</HueTag>}
      </OverflowList>
    </div>
  )
}
```

## When to Use & Alternatives

- Tags, filters, or collaborators of varying number that have to stay on one row
- Paths or action buttons in a narrowing container, with the rest available under +N

| Alternative | When to Choose It Instead |
| --- | --- |
| [ScrollArea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md) | Nothing folds and users scroll to see everything |
| [Carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md) | Swiping through cards or images one by one |
| [Tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md) | A single piece of text is cut off and shows in full on hover |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between visible items and the +N button, skipping folded items |
| `Enter / Space` | Open the folded items from the +N button |
| `Esc` | Close the popup and return focus to the +N button |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### OverflowList

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly Item[]` | — | Items in display order |
| `children` | `(item: Item, index: number) => React.ReactNode` | — | Renders one item, both in the row and in the default popup |
| `collapseFrom?` | `'start' \| 'middle' \| 'end'` | `'end'` | Which side folds first; `middle` keeps the first item and folds the ones after it |
| `minVisible?` | `number` | `1` | Items that always stay in the row; the last one shrinks when there is no room |
| `itemToKey?` | `(item: Item, index: number) => React.Key` | — | Unique key of an item; the index by default |
| `renderOverflow?` | `(hiddenItems: Item[]) => React.ReactNode` | — | Replaces the +N button and its popup, such as with a Menu that lists the folded items |

### OverflowListCount

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | Number of folded items |

### Types

**`Layout`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `visible` | `number` | Yes | Number of items left in the row |
| `measured` | `boolean` | Yes | False until the first measurement |
| `tight` | `boolean` | Yes | Even `minVisible` items don't fit, so the last one has to shrink |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-hidden` | Present on folded items |
| `data-shrink` | Present on the item that shrinks when there is no room |
