# KitchenDisplayPage

> Page 46 · Kitchen Display — Open orders on a kitchen screen; late ones change color.

- Each order shows how close it is to being late
- Check dishes off one by one, or serve the whole order
- The same dish counted across orders

- Install: `npx shadcn@latest add @glaze/page-kitchen-display`
- Import: `import { KitchenDisplayPage } from '@/components/pages/kitchen-display-page'`
- Category: commerce
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/kitchen-display?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-kitchen-display.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { KitchenDisplayPage } from '@/components/pages/kitchen-display-page'

export default function Page() {
  return <KitchenDisplayPage />
}
```

## Built from

- UI components: [alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`
