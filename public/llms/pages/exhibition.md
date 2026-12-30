# ExhibitionPage

> Page 55 · Online Exhibition — See the works room by room, then book tickets.

- Three rooms, with a card for every work
- Open a work for a large view and its notes; arrow keys move on
- Opening hours, address, and tickets

- Install: `npx shadcn@latest add @glaze/page-exhibition`
- Import: `import { ExhibitionPage } from '@/components/pages/exhibition-page'`
- Category: site
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/exhibition?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-exhibition.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { ExhibitionPage } from '@/components/pages/exhibition-page'

export default function Page() {
  return <ExhibitionPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
