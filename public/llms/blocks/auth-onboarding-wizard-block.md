# AuthOnboardingWizardBlock

> Auth & Workspace Onboarding Wizard — Four-step workspace setup wizard: account, team size, member invites, and activation pass.

- Four-step Stepper flow with form validation
- Quick presets for team size and role preferences
- Multi-member invitations and workspace activation summary

- Install: `npx shadcn@latest add @glaze/auth-onboarding-wizard-block`
- Import: `import { AuthOnboardingWizardBlock } from '@/components/blocks/auth-onboarding-wizard-block'`
- Category: auth
- Preview route on the docs site: `/view/blocks/auth-onboarding-wizard-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/auth-onboarding-wizard-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AuthOnboardingWizardBlock } from '@/components/blocks/auth-onboarding-wizard-block'

export function Example() {
  return <AuthOnboardingWizardBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AuthOnboardingWizardBlock, type OnboardingInvite } from '@/components/blocks/auth-onboarding-wizard-block'

export function Example({ initialInvites }: { initialInvites: OnboardingInvite[] }) {
  const [invites, setInvites] = React.useState(initialInvites)
  return (
    <AuthOnboardingWizardBlock
      invites={invites}
      onInvitesChange={setInvites}
    />
  )
}
```

## Props

### AuthOnboardingWizardBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Create workspace'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status summary) |
| `brandName?` | `string` | `'Starwave'` | Brand name |
| `defaultStep?` | `number` | `0` | Initial step index (0–3) |
| `defaultValues?` | `OnboardingValues` | `DEFAULT_VALUES` | Values the account and workspace fields start with |
| `regions?` | `OnboardingRegion[]` | `DEFAULT_REGIONS` | Data storage regions offered in the workspace step |
| `invites?` | `OnboardingInvite[]` | — | Members to invite; pass it together with onInvitesChange to control the list |
| `defaultInvites?` | `OnboardingInvite[]` | `DEFAULT_INVITES` | Members the invite list starts with when the block manages it itself |
| `onInvitesChange?` | `( invites: OnboardingInvite[], eventDetails: AuthOnboardingWizardBlockChangeEventDetails, ) => void` | — | Called with the next list when a member is added or removed |
| `workspaceId?` | `string` | — | Workspace ID shown in the last step; a sample ID is made up when omitted |
| `activationToken?` | `string` | `DEFAULT_ACTIVATION_TOKEN` | Setup token shown masked in the last step and copied in full |
| `onStepChange?` | `(step: number) => void` | — | Called when the step changes |
| `onComplete?` | `(payload: OnboardingCompletePayload) => void` | — | Called when the wizard finishes and the workspace is activated |

### Types

**`OnboardingInvite`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique member ID |
| `name` | `string` | Yes | Member name or short name |
| `email` | `string` | Yes | Member email |
| `role` | `OnboardingRole` | Yes | Assigned role |
| `hue` | `Hue` | Yes | Avatar hue |

**`OnboardingValues`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fullName` | `string` | Yes | Account name |
| `email` | `string` | Yes | Sign-up email |
| `password` | `string` | Yes | Sign-in password |
| `workspaceName` | `string` | Yes | Workspace name |
| `teamSize` | `OnboardingTeamSize` | Yes | Team size |
| `region` | `string` | Yes | `value` of the chosen data storage region |

**`OnboardingRegion`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Identifier reported as `region` in the payload |
| `label` | `string` | Yes | Name shown in the picker |

**`OnboardingCompletePayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fullName` | `string` | Yes | Account name |
| `email` | `string` | Yes | Sign-up email |
| `password` | `string` | Yes | Sign-in password |
| `workspaceName` | `string` | Yes | Workspace name |
| `teamSize` | `OnboardingTeamSize` | Yes | Team size |
| `region` | `string` | Yes | Data storage region |
| `invites` | `OnboardingInvite[]` | Yes | Invited members |
| `workspaceId` | `string` | Yes | ID of the activated workspace |
| `enforceMfa` | `boolean` | Yes | Whether two-step verification is enabled |
| `seedSample` | `boolean` | Yes | Whether sample projects are imported |

- `AuthOnboardingWizardBlockChangeEventDetails` = `ChangeEventDetails< 'item-press' \| 'keyboard' >`
- `OnboardingTeamSize` = `'1-10' \| '11-50' \| '51-200' \| '200+'`
- `OnboardingRole` = `'admin' \| 'editor' \| 'viewer'`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [password-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
