# DiaryPage

> Page 56 · Diary — Words, mood, photos, and voice for every day.

- Words, photos, and voice kept by day
- A year calendar colored by mood
- The same day in earlier years

- Install: `npx shadcn@latest add @glaze/page-diary`
- Import: `import { DiaryPage } from '@/components/pages/diary-page'`
- Category: life
- Color mode and palette: expressive / `warm-editorial` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/diary?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-diary.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { DiaryPage } from '@/components/pages/diary-page'

export default function Page() {
  return <DiaryPage />
}
```

## Built from

- Cards: [voice-memo-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/voice-memo-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`
