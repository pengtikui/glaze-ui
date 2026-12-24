# ActionBar

> Floating or inline bulk-action bar shown on multi-selection.

- Install: `npx shadcn@latest add @glaze/action-bar`
- Import from: `@/components/ui/action-bar`
- Exports: `ActionBar`, `ActionBarCount`, `ActionBarActions`, `ActionBarDismiss`
- npm dependencies: `@phosphor-icons/react`, `cn`, `motion`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/action-bar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/action-bar-demo.json

## Usage

```tsx
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="relative min-h-48">
      {/* scope="container" floats at the bottom of the nearest relative container;scope="page" floats at the bottom of the page */}
      <ActionBar position="floating" scope="container" open>
        <ActionBarCount count={3} />
        <ActionBarActions>
          <Button size="sm" variant="dark-surface">Archive</Button>
          <Button size="sm" variant="dark-on-coral">Delete</Button>
          <ActionBarDismiss onClick={() => {}} />
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}
```

## Examples

### Inline mode and custom labels

position="inline" renders in document flow; ActionBarCount and ActionBarDismiss accept custom children.

```tsx
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <ActionBar position="inline" open>
      <ActionBarCount count={3}>3 edge nodes selected</ActionBarCount>
      <ActionBarActions>
        <Button size="sm" variant="primary">Upgrade</Button>
        <Button size="sm" variant="danger">Decommission</Button>
        <ActionBarDismiss>Deselect</ActionBarDismiss>
      </ActionBarActions>
    </ActionBar>
  )
}
```

## When to Use & Alternatives

- Floating bottom bulk-action bar after multi-selecting table rows, files, or cards (page- or container-scoped)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md) | Fixed persistent toolbar at the top of a region |
| [ContextMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/context-menu.md) | Right-click shortcuts for a single record |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | Bind to clear selection and dismiss the action bar |

- **Reduced Motion**: Shows and hides without the slide when the system asks for reduced motion

## API Reference

### ActionBar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | `true` | Whether the action bar is shown |
| `position?` | `ActionBarPosition` | `'floating'` | Position: floating is a pill floating at the bottom, inline sits in the document flow |
| `scope?` | `ActionBarScope` | `'page'` | Float scope (only with position="floating"): page fixes it to the bottom of the page, container floats it at the bottom of the nearest relative container |

### ActionBarCount

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | Number of selected items |

### ActionBarActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### ActionBarDismiss

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

- `ActionBarPosition` = `'inline' \| 'floating'`
- `ActionBarScope` = `'page' \| 'container'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-position` | Position mode (floating | inline) |
| `data-scope` | Floating boundary scope (page | container, applies only when floating) |

### CSS Variables

- `--glaze-shadow-overlay`
