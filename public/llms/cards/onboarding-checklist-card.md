# OnboardingChecklistCard

> Onboarding Checklist (L33) — Activation progress bar · interactive step checklist and quick actions

- Install: `npx shadcn@latest add @glaze/onboarding-checklist-card`
- Import: `import { OnboardingChecklistCard } from '@/components/cards/onboarding-checklist-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/onboarding-checklist-card.json

## Usage

```tsx
import { OnboardingChecklistCard } from '@/components/cards/onboarding-checklist-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <OnboardingChecklistCard
      tone="white"
      title="Workspace setup"
      subtitle="2 of 4 done"
      steps={[
        { id: 's1', title: 'Create first project', description: 'Created “Billing Center”', completed: true },
        { id: 's2', title: 'Connect SSO', description: 'OIDC provider connected', completed: true },
        { id: 's3', title: 'Set up alert channel', description: 'Latency and error alerts', completed: false, actionLabel: 'Set up' },
        { id: 's4', title: 'Invite teammates', description: 'Invite at least 2 people', completed: false, actionLabel: 'Invite' },
      ]}
      onStepAction={(id) => toast({ title: `Opening step ${id}`, status: 'info' })}
    />
  )
}
```

## Props

### OnboardingChecklistCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Optional subtitle (e.g. current stage or progress summary) |
| `steps` | `OnboardingStep[]` | — | Onboarding steps |
| `onToggle?` | `(id: string, completed: boolean) => void` | — | Called when a step's done state is toggled |
| `onStepAction?` | `(id: string) => void` | — | Called when a step's action button is clicked |

### Types

**`OnboardingStep`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique step ID |
| `title` | `string` | Yes | Step title |
| `description` | `string` | No | Short step description |
| `completed` | `boolean` | No | Whether it is done |
| `actionLabel` | `string` | No | Optional action button text (e.g. "Set up") |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
