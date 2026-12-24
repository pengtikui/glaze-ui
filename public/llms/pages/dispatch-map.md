# DispatchMapPage

> Page 41 · Delivery Dispatch — A full-screen map for tracking couriers and assigning orders.

- Couriers moving along the streets
- Nearest couriers first, assigned in one press
- Pan and zoom under floating panels

- Install: `npx shadcn@latest add @glaze/page-dispatch-map`
- Import: `import { DispatchMapPage } from '@/components/pages/dispatch-map-page'`
- Category: ops
- Color mode and palette: harmonious / `mineral-cool` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/dispatch-map?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-dispatch-map.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { DispatchMapPage } from '@/components/pages/dispatch-map-page'

export default function Page() {
  return <DispatchMapPage />
}
```

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [floating-panel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/floating-panel.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
