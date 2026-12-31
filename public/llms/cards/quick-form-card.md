# QuickFormCard

> Quick Form (L19) — Lightweight ticket submission with live validation

- Install: `npx shadcn@latest add @glaze/quick-form-card`
- Import: `import { QuickFormCard } from '@/components/cards/quick-form-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quick-form-card.json

## Usage

```tsx
import { QuickFormCard } from '@/components/cards/quick-form-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <QuickFormCard
      tone="white"
      categories={[
        { value: 'incident', label: 'Production alert' },
        { value: 'feature', label: 'Change request' },
        { value: 'access', label: 'Access request' },
      ]}
      onSubmitValues={(v) =>
        toast({ title: 'Ticket submitted', description: `${v.title} (${v.category})`, status: 'normal' })
      }
    />
  )
}
```

## Props

### QuickFormCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'New ticket'` | Heading of the form |
| `subtitle?` | `string` | — | Line under the heading, omit to hide |
| `categories` | `QuickFormCategory[]` | — | Choices of the category select; the first one is selected at first |
| `submitLabel?` | `string` | `'Submit'` | Text of the submit button |
| `tone?` | `TileTone` | `'white'` | Card background |
| `onSubmitValues?` | `(values: QuickFormValues) => void` | — | Called with the title, category and notes when a valid form is submitted |

### Types

**`QuickFormValues`**

| Field | Type | Required |
| --- | --- | --- |
| `title` | `string` | Yes |
| `category` | `string` | Yes |
| `notes` | `string` | Yes |

**`QuickFormCategory`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Value submitted with the form |
| `label` | `string` | Yes | Text shown in the select |

## Built from

- UI components: [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
