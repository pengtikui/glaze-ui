# CoursePlayerPage

> Page 28 · Course Player — Course outline, notes, questions, and a quiz.

- Moves on when a lesson is finished
- Notes linked to lesson and time
- Downloads and a quiz

- Install: `npx shadcn@latest add @glaze/page-course-player`
- Import: `import { CoursePlayerPage } from '@/components/pages/course-player-page'`
- Category: life
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/course-player?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-course-player.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CoursePlayerPage } from '@/components/pages/course-player-page'

export default function Page() {
  return <CoursePlayerPage />
}
```

## Built from

- Blocks: [life-course-outline-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/life-course-outline-block.md)
- Cards: [quiz-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quiz-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
