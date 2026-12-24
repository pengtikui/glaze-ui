# MagazinePage

> Page 33 · Magazine — Masthead, lead story, feature band, and an article index.

- Hover a byline to see the writer
- Filter by topic, then page through
- Read summaries and save them in a drawer

- Install: `npx shadcn@latest add @glaze/page-magazine`
- Import: `import { MagazinePage } from '@/components/pages/magazine-page'`
- Category: site
- Color mode and palette: expressive / `warm-editorial` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/magazine?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-magazine.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { MagazinePage } from '@/components/pages/magazine-page'

export default function Page() {
  return <MagazinePage />
}
```

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [navigation-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/navigation-menu.md), [overflow-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/overflow-list.md), [pagination](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pagination.md), [preview-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
