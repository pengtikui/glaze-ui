# LandingPage

> Page 20 · Product Landing Page — Single-page product site with hero, features, pricing, and FAQ.

- Hero shows the product interface
- Monthly and yearly prices
- Trial sign-up by phone number

- Install: `npx shadcn@latest add @glaze/page-landing`
- Import: `import { LandingPage } from '@/components/pages/landing-page'`
- Category: site
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/landing?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-landing.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { LandingPage } from '@/components/pages/landing-page'

export default function Page() {
  return <LandingPage />
}
```

## Built from

- Cards: [bar-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bar-trend-card.md), [leave-balance-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/leave-balance-card.md), [shift-roster-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/shift-roster-card.md)
- UI components: [accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md), [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
