# ChecklistCard

> Checklist (T4) — Checkboxes · completion count · category tags

- Install: `npx shadcn@latest add @glaze/checklist-card`
- Import: `import { ChecklistCard } from '@/components/cards/checklist-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/checklist-card.json

## Usage

```tsx
import { ChecklistCard } from '@/components/cards/checklist-card'

export function Example() {
  return (
    <ChecklistCard
      tone="white"
      title="Release checklist"
      items={[
        { id: '1', label: 'Bump version and changelog', checked: true, tag: 'Docs', hue: 'periwinkle' },
        { id: '2', label: 'Review DB migrations', checked: true, tag: 'Backend', hue: 'sky' },
        { id: '3', label: 'Run regression tests', checked: true, tag: 'QA', hue: 'mint' },
        { id: '4', label: 'Watch 10% canary for 1 hour', checked: false, tag: 'Ops', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### ChecklistCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `items` | `ChecklistItem[]` | — | To-do tasks |
| `onCheckedChange?` | `(id: string, checked: boolean) => void` | — | Called when a checkbox changes |

### Types

**`ChecklistItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique task ID |
| `label` | `string` | Yes | Task title |
| `checked` | `boolean` | No | Whether it is done |
| `tag` | `string` | No | Optional category tag |
| `hue` | `Hue` | No | Tag hue |

## Built from

- UI components: [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
