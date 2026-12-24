# SocialHelpCenterBlock

> Help Center — Searchable frequently asked questions.

- Filter by topic and keyword
- Rate each answer
- Contact support when nothing matches

- Install: `npx shadcn@latest add @glaze/social-help-center-block`
- Import: `import { SocialHelpCenterBlock } from '@/components/blocks/social-help-center-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-help-center-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-help-center-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialHelpCenterBlock } from '@/components/blocks/social-help-center-block'

export function Example() {
  return <SocialHelpCenterBlock />
}
```

## Props

### SocialHelpCenterBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'How can we help?'` | Heading above the search field |
| `topics?` | `HelpTopic[]` | `DEFAULT_TOPICS` | Topics that filter the questions |
| `questions?` | `HelpQuestion[]` | `DEFAULT_QUESTIONS` | Questions with their answers |
| `feedback?` | `Record<string, boolean>` | — | Ratings by question ID, true for helpful; pass with onFeedbackChange to control them |
| `defaultFeedback?` | `Record<string, boolean>` | `{}` | Ratings the block starts with when it manages them itself |
| `onFeedbackChange?` | `(feedback: Record<string, boolean>, eventDetails: SocialHelpCenterBlockChangeEventDetails) => void` | — | Called with the next ratings when a question is rated |
| `onFeedback?` | `(questionId: string, helpful: boolean) => void` | — | Called when a question is rated |
| `onContact?` | `() => void` | — | Called when the contact button is clicked |

### Types

**`HelpTopic`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | ID that questions point to |
| `label` | `string` | Yes | Topic name |
| `icon` | `React.ReactNode` | Yes | Icon shown before the name |
| `hue` | `Hue` | Yes | Color of the icon and of the card while the topic is selected |

**`HelpQuestion`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID of the question |
| `topic` | `string` | Yes | Topic ID |
| `question` | `string` | Yes | The question as the user would ask it |
| `answer` | `string` | Yes | Answer shown when the question is opened |

- `SocialHelpCenterBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
