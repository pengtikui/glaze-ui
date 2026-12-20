# Breadcrumb (面包屑)

> 展示当前页面层级路径的导航条。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/breadcrumb
```

- **Registry JSON**: `/r/breadcrumb.json`
- **Import Path**: `@/components/ui/breadcrumb`
- **Exports**: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- 3 层及以上的深层目录、文件浏览器或设置子页，标明当前位置并支持快速回溯

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tabs (标签页)](/llms/components/tabs.md) | 同层级视图切换，而非父子层级路径 |
| [Stepper (步骤条)](/llms/components/stepper.md) | 有先后顺序的线性流程步骤 |

## API Reference

### Breadcrumb

Extends: `React.ComponentProps<'nav'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label?` | `string` | — | 屏幕阅读器标签 |

### BreadcrumbList

Extends: `React.ComponentProps<'ol'>`

Inherits standard Base UI / HTML element props.

### BreadcrumbItem

Extends: `React.ComponentProps<'li'>`

Inherits standard Base UI / HTML element props.

### BreadcrumbLink

Extends: `useRender.ComponentProps<'a'>`

Inherits standard Base UI / HTML element props.

### BreadcrumbPage

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### BreadcrumbSeparator

Extends: `React.ComponentProps<'li'>`

Inherits standard Base UI / HTML element props.

### BreadcrumbEllipsis

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

## Source Code

```tsx
import * as React from 'react'
import { useRender } from '@base-ui/react/use-render'
import { CaretRight, DotsThree } from '@phosphor-icons/react'
import { cn } from 'cn'

export interface BreadcrumbProps extends React.ComponentProps<'nav'> {
  /** 屏幕阅读器标签 */
  'aria-label'?: string
}

export function Breadcrumb({ 'aria-label': ariaLabel = '面包屑导航', ...props }: BreadcrumbProps) {
  return <nav data-slot="breadcrumb" aria-label={ariaLabel} {...props} />
}

export function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'm-0 flex flex-wrap items-center gap-1.5 p-0 text-[14px] leading-5 text-glaze-n600 list-none',
        className,
      )}
      {...props}
    />
  )
}

export function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex min-w-0 items-center gap-1.5', className)}
      {...props}
    />
  )
}

export interface BreadcrumbLinkProps extends useRender.ComponentProps<'a'> {}

/** 面包屑可点击项；搭配路由或按钮用 `render={<button onClick={…} />}`。 */
export function BreadcrumbLink({ render, className, ...props }: BreadcrumbLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      'data-slot': 'breadcrumb-link',
      className: cn(
        'inline-flex cursor-pointer items-center gap-1.5 truncate font-medium text-glaze-n600 no-underline transition-colors duration-150 outline-none hover:text-glaze-n900 focus-visible:rounded-full focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        className,
      ),
      ...props,
    },
  })
}

export function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        'inline-flex min-w-0 items-center gap-1.5 truncate font-glaze-display font-semibold text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('inline-flex shrink-0 items-center text-glaze-n300', className)}
      {...props}
    >
      {children ?? <CaretRight size={14} weight="bold" />}
    </li>
  )
}

export function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        'inline-flex h-6 w-6 items-center justify-center rounded-full text-glaze-n500',
        className,
      )}
      {...props}
    >
      <DotsThree size={16} weight="bold" />
      <span className="sr-only">更多层级</span>
    </span>
  )
}
```
