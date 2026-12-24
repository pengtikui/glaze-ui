# ArticleReaderPage

> Page 21 · Article Reader — Long-form article with table of contents and reading progress.

- Contents follow the scroll position
- Three text sizes
- Charts and tables inside the text

- Install: `npx shadcn@latest add @glaze/page-article-reader`
- Import: `import { ArticleReaderPage } from '@/components/pages/article-reader-page'`
- Category: site
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/article-reader?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-article-reader.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { ArticleReaderPage } from '@/components/pages/article-reader-page'

export default function Page() {
  return <ArticleReaderPage />
}
```

## Built from

- Cards: [social-newsletter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-newsletter-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/typeset`
- npm: `@phosphor-icons/react`, `cn`
