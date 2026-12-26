# WorkspaceOrgChartBlock

> Org Chart — A company org chart laid out by reporting line.

- Expandable teams
- People search
- Zoom and pan

- Install: `npx shadcn@latest add @glaze/workspace-org-chart-block`
- Import: `import { WorkspaceOrgChartBlock } from '@/components/blocks/workspace-org-chart-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-org-chart-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-org-chart-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceOrgChartBlock } from '@/components/blocks/workspace-org-chart-block'

export function Example() {
  return <WorkspaceOrgChartBlock />
}
```

## Props

### WorkspaceOrgChartBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Org chart'` | Heading above the chart, followed by the headcount |
| `root?` | `OrgPerson` | `DEFAULT_ROOT` | Person at the top; everyone else hangs off `reports` |
| `defaultValue?` | `string` | `'e1'` | Person selected at first |
| `onPersonSelect?` | `(person: OrgPerson) => void` | — | Called with the person whose card was clicked |

### Types

**`OrgPerson`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `role` | `string` | Yes | — |
| `team` | `string` | No | Department shown on the card; set it on the people who lead one |
| `hue` | `Hue` | No | Department color, inherited by everyone below |
| `email` | `string` | No | — |
| `phone` | `string` | No | Extension or phone number |
| `city` | `string` | No | — |
| `reports` | `OrgPerson[]` | No | People who report to this person |

**`ChartContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `selected` | `string` | Yes |
| `collapsed` | `ReadonlySet<string>` | Yes |
| `query` | `string` | Yes |
| `onSelect` | `(person: OrgPerson) => void` | Yes |
| `onToggle` | `(id: string) => void` | Yes |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [preview-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `@phosphor-icons/react`, `cn`
