# TreeView

> Hierarchical tree with expand/collapse, indent guides, and checkboxes.

- Install: `npx shadcn@latest add @glaze/tree-view`
- Import from: `@/components/ui/tree-view`
- Exports: `TreeView`, `TreeViewItem`, `TreeViewItemTrigger`, `TreeViewItemContent`, `TreeViewCheckbox`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/checkbox`, `@glaze/controllable`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tree-view.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tree-view-demo.json

## Usage

```tsx
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  return (
    <TreeView defaultValue="src/button.tsx" defaultExpanded={['src']}>
      <TreeViewItem value="src" branch>
        <TreeViewItemTrigger>src</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="src/button.tsx">
            <TreeViewItemTrigger>button.tsx</TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}
```

## Examples

### Checkbox selection

Place TreeViewCheckbox beside TreeViewItemTrigger so checking a box does not toggle the node.

```tsx
import * as React from 'react'
import {
  TreeView,
  TreeViewCheckbox,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'perm/read': true,
    'perm/write': true,
  })
  return (
    <TreeView defaultExpanded={['perm']}>
      <TreeViewItem value="perm" branch>
        <TreeViewItemTrigger>Project permissions</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="perm/read">
            <div className="flex items-center gap-2 ps-4">
              <TreeViewCheckbox aria-label="View only"
                checked={Boolean(checked['perm/read'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/read': Boolean(v) }))}
              />
              <TreeViewItemTrigger hideIcon>View only</TreeViewItemTrigger>
            </div>
          </TreeViewItem>
          <TreeViewItem value="perm/write">
            <div className="flex items-center gap-2 ps-4">
              <TreeViewCheckbox aria-label="Edit settings"
                checked={Boolean(checked['perm/write'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/write': Boolean(v) }))}
              />
              <TreeViewItemTrigger hideIcon>Edit settings</TreeViewItemTrigger>
            </div>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}
```

### Controlled expansion and custom icons

Control selection and expansion with value and expanded; pass icon to replace the default folder and file icons.

```tsx
import * as React from 'react'
import { FolderSimpleIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [selectedId, setSelectedId] = React.useState('svc/gateway')
  const [expandedIds, setExpandedIds] = React.useState(['svc', 'svc/edge'])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpandedIds(['svc', 'svc/edge'])}>Expand all</Button>
        <Button size="sm" variant="ghost" onClick={() => setExpandedIds([])}>Collapse all</Button>
      </div>
      <TreeView
        value={selectedId}
        onValueChange={setSelectedId}
        expanded={expandedIds}
        onExpandedChange={setExpandedIds}
      >
        <TreeViewItem value="svc" branch>
          <TreeViewItemTrigger icon={<FolderSimpleIcon size={15} />}>Cluster services</TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="svc/edge" branch>
              <TreeViewItemTrigger icon={<PulseIcon size={15} />}>Edge layer</TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="svc/gateway">
                  <TreeViewItemTrigger icon={<ShieldCheckIcon size={15} />}>
                    <span>api-gateway</span>
                    <HueTag hue="mint" size="xs" className="ms-auto">Healthy</HueTag>
                  </TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
    </div>
  )
}
```

## When to Use & Alternatives

- Browsing and selecting hierarchical structures such as file directories, org charts, nested categories, or code repos

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md) | Fixed 1–2 level app navigation |
| [JsonViewer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/json-viewer.md) | Read-only JSON objects with value-type syntax highlighting |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between visible controls |
| `→ / ←` | Press → to expand the focused branch or ← to collapse it |
| `Enter / Space` | Toggle a branch or select a leaf |

## API Reference

### TreeView

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Value of the selected item (controlled) |
| `defaultValue?` | `string` | — | Initially selected item (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: TreeViewChangeEventDetails) => void` | — | Called when another item is selected |
| `expanded?` | `string[]` | — | Values of the expanded items (controlled) |
| `defaultExpanded?` | `string[]` | `NONE_EXPANDED` | Initially expanded items (uncontrolled) |
| `onExpandedChange?` | `(expanded: string[], eventDetails: TreeViewExpandedChangeEventDetails) => void` | — | Called when an item expands or collapses |

### TreeViewItem

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Identifies the item; unique within the tree |
| `branch?` | `boolean` | `false` | Whether it has children (can expand/collapse) |

### TreeViewItemTrigger

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Custom node icon; shows a folder/file icon by branch state when omitted |
| `hideIcon?` | `boolean` | `false` | Hides the default icon |

### TreeViewItemContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TreeViewCheckbox

Also takes the props of [Checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md).

### Types

**`TreeViewContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | No |
| `select` | `(value: string, eventDetails: TreeViewChangeEventDetails) => void` | Yes |
| `expanded` | `readonly string[]` | Yes |
| `toggleExpand` | `(value: string, eventDetails: TreeViewExpandedChangeEventDetails) => void` | Yes |

**`TreeItemContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `depth` | `number` | Yes |
| `isBranch` | `boolean` | Yes |
| `isOpen` | `boolean` | Yes |
| `isSelected` | `boolean` | Yes |

- `TreeViewChangeEventDetails` = `ChangeEventDetails<'item-press'>`
- `TreeViewExpandedChangeEventDetails` = `ChangeEventDetails<'trigger-press' \| 'keyboard'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when a branch node is expanded |
| `data-selected` | Present on the selected node |

### CSS Variables

- `--radius-inner`
