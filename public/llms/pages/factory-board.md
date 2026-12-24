# FactoryBoardPage

> Page 39 · Factory Wall Board — A wall display beside the line: output, stations, and help calls.

- Output and gap in type you can read from afar
- Touch a station to call for help and stop the belt
- Hourly output against the target line

- Install: `npx shadcn@latest add @glaze/page-factory-board`
- Import: `import { FactoryBoardPage } from '@/components/pages/factory-board-page'`
- Category: ops
- Color mode and palette: harmonious / `mineral-cool` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/factory-board?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-factory-board.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { FactoryBoardPage } from '@/components/pages/factory-board-page'

export default function Page() {
  return <FactoryBoardPage />
}
```

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`
