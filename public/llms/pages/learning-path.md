# LearningPathPage

> Page 40 · Learning Path — A language course you follow lesson by lesson along a trail.

- Every unit is terrain in its own color
- Choice and sentence exercises, with missed ones repeated
- Streak, XP, and hearts

- Install: `npx shadcn@latest add @glaze/page-learning-path`
- Import: `import { LearningPathPage } from '@/components/pages/learning-path-page'`
- Category: life
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/learning-path?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-learning-path.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { LearningPathPage } from '@/components/pages/learning-path-page'

export default function Page() {
  return <LearningPathPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [confetti](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/confetti.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`
