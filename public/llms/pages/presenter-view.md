# PresenterViewPage

> Page 54 · Presenter View — Current slide, next slide, notes, and a timer.

- Turn pages by keyboard, or see every slide
- Shows whether you are ahead or behind
- Adjustable note size

- Install: `npx shadcn@latest add @glaze/page-presenter-view`
- Import: `import { PresenterViewPage } from '@/components/pages/presenter-view-page'`
- Category: workspace
- Color mode and palette: harmonious / `mineral-cool` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/presenter-view?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-presenter-view.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { PresenterViewPage } from '@/components/pages/presenter-view-page'

export default function Page() {
  return <PresenterViewPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
