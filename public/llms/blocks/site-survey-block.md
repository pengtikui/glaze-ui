# SiteSurveyBlock

> Survey — A satisfaction survey with one question per screen.

- Each question can take its own background
- Picture answers and a 0–10 scale
- Works from the keyboard

- Install: `npx shadcn@latest add @glaze/site-survey-block`
- Import: `import { SiteSurveyBlock } from '@/components/blocks/site-survey-block'`
- Category: site
- Preview route on the docs site: `/view/blocks/site-survey-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/site-survey-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SiteSurveyBlock } from '@/components/blocks/site-survey-block'

export function Example() {
  return <SiteSurveyBlock />
}
```

## Props

### SiteSurveyBlock

Also takes the props of [Tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<TileProps, 'title' \| 'onSubmit' \| 'size' \| 'tone' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand?` | `string` | `'Lakeside Stay'` | Who is asking, shown at the top |
| `questions?` | `SiteSurveyQuestion[]` | `DEFAULT_QUESTIONS` | Questions asked one screen at a time |
| `thanksTitle?` | `string` | `'Got it, thank you'` | Heading of the last screen |
| `thanksText?` | `string` | `'Breakfast is on us next time. It’s already in your account.'` | Sentence under the heading of the last screen |
| `onComplete?` | `(answers: Record<string, string[]>) => void` | — | Called with the answers by question name; skipped questions are empty |

### Types

**`SiteSurveyQuestion`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Form field name, also the key of its answers in onComplete |
| `title` | `string` | Yes | The question itself |
| `tone` | `Hue` | No | Background color while this question is shown; the page accent when omitted |
| `type` | `'text' \| 'picture' \| 'scale' \| 'open'` | Yes | `text` list of answers, `picture` image grid, `scale` 0 to 10, `open` free text |
| `required` | `boolean` | No | Needs an answer and cannot be skipped |
| `multiple` | `boolean` | No | Lets several choices be picked |
| `choices` | `{ value: string; label: string; picture?: string }[]` | No | Answers of a `text` or `picture` question; `picture` is the image URL |
| `scaleLabels` | `[string, string]` | No | Words at both ends of a scale |
| `placeholder` | `string` | No | Hint inside the text box of an `open` question |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [questionnaire](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/questionnaire.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
