# ContractSignPage

> Page 52 · Contract Signing — The contract with the spots left to fill in and sign.

- Jump from one open field to the next
- Draw or type a signature
- Signing progress and history

- Install: `npx shadcn@latest add @glaze/page-contract-sign`
- Import: `import { ContractSignPage } from '@/components/pages/contract-sign-page'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/contract-sign?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-contract-sign.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { ContractSignPage } from '@/components/pages/contract-sign-page'

export default function Page() {
  return <ContractSignPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [scroll-area](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`, `motion`
