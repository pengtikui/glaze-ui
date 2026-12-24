# PortfolioPage

> Page 35 · Portfolio — Poster-size opener, stacked full-screen projects, and a contact form.

- Each project slides over the last as you scroll
- Four projects, four picture layouts
- Contact form with a budget

- Install: `npx shadcn@latest add @glaze/page-portfolio`
- Import: `import { PortfolioPage } from '@/components/pages/portfolio-page'`
- Category: site
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/portfolio?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-portfolio.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { PortfolioPage } from '@/components/pages/portfolio-page'

export default function Page() {
  return <PortfolioPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [theme-toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/theme-toggle.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
