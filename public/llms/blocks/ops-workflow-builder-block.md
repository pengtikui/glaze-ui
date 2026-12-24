# OpsWorkflowBuilderBlock

> Workflow Builder — Build an automated workflow on a canvas and test it.

- Add steps
- Conditional branches
- Test runs

- Install: `npx shadcn@latest add @glaze/ops-workflow-builder-block`
- Import: `import { OpsWorkflowBuilderBlock } from '@/components/blocks/ops-workflow-builder-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-workflow-builder-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-workflow-builder-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsWorkflowBuilderBlock } from '@/components/blocks/ops-workflow-builder-block'

export function Example() {
  return <OpsWorkflowBuilderBlock />
}
```

## Props

### OpsWorkflowBuilderBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Refund flow'` | Workflow name in the header |
| `stages?` | `WorkflowStage[]` | `DEFAULT_STAGES` | Stages that group the steps on the canvas |
| `workflow?` | `Workflow` | — | Steps and links on the canvas; pass it together with onWorkflowChange to control them |
| `defaultWorkflow?` | `Workflow` | `DEFAULT_WORKFLOW` | Steps and links the builder starts with when it manages the workflow itself |
| `onWorkflowChange?` | `(workflow: Workflow, eventDetails: OpsWorkflowBuilderBlockChangeEventDetails) => void` | — | Called with the next steps and links when a step is added, edited, or deleted |

### Types

**`Workflow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `steps` | `WorkflowStep[]` | Yes | Steps on the canvas |
| `links` | `WorkflowLink[]` | Yes | Links between the steps |

**`WorkflowStage`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `title` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Color of the group around its steps |

**`WorkflowStep`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `stage` | `string` | Yes | Id of the stage the step sits in |
| `kind` | `WorkflowStepKind` | Yes | Decides the icon, the color and which settings the step has |
| `name` | `string` | Yes | — |
| `detail` | `string` | No | Second line of the card |
| `threshold` | `number` | No | Amount a `condition` step compares with |
| `retries` | `number` | No | Tries again this many times after a failure; 0 stops the run |

**`WorkflowLink`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | `string` | Yes | Id of the step the link leaves |
| `to` | `string` | Yes | Id of the step the link enters |
| `when` | `'yes' \| 'no'` | No | Branch of a `condition` step |

**`Run`**

| Field | Type | Required |
| --- | --- | --- |
| `passed` | `string[]` | Yes |
| `finished` | `boolean` | Yes |

- `OpsWorkflowBuilderBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'input-change' \| 'none'>`
- `WorkflowStepKind` = `'trigger' \| 'condition' \| 'ai' \| 'data' \| 'wait' \| 'notify' \| 'mail'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [collapsible](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/collapsible.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md), [topology-edge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-edge.md), [topology-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-group.md), [topology-node](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-node.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `@phosphor-icons/react`, `@xyflow/react`, `cn`
