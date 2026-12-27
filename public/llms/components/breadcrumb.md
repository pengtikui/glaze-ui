# Breadcrumb

> Navigation trail showing the current page hierarchy.

- Install: `npx shadcn@latest add @glaze/breadcrumb`
- Import from: `@/components/ui/breadcrumb`
- Exports: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/breadcrumb.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/breadcrumb-demo.json

## Usage

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb aria-label="Project path">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Workspace</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#clusters">Clusters</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Shanghai primary node</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

## Examples

### Collapsed middle items

```tsx
import { HouseIcon } from '@phosphor-icons/react'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb aria-label="Collapsed path">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#root"><HouseIcon size={14} /><span>Home</span></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#settings">Settings</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Access keys</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

### Custom separator and link rendering

BreadcrumbSeparator accepts custom children; BreadcrumbLink supports render for router links or buttons.

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb aria-label="Docs path">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<button type="button" />}>All projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink render={<button type="button" />}>Payment gateway</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Webhook logs</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

## When to Use & Alternatives

- Hierarchies 3+ levels deep (folders, file browsers, nested settings) to show location and jump back up

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | Sibling views at the same hierarchy level |
| [Stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md) | Sequential multi-step workflows |
| [OverflowList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/overflow-list.md) | The path is too long and its middle levels should fold |

## API Reference

### Breadcrumb

Also takes the props of [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label?` | `string` | — | Screen reader label |

### BreadcrumbList

Also takes the props of [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol).

### BreadcrumbItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

### BreadcrumbLink

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a).

### BreadcrumbPage

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### BreadcrumbSeparator

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

### BreadcrumbEllipsis

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).
