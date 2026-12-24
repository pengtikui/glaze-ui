# TeamMembersBlock

> Team Members & RBAC Block — Workspace member directory with inline role updates and member invitations.

- Header avatar stack and seat quota summary cards
- Live member search with inline RBAC role switching
- Validated invite dialog for adding new members

- Install: `npx shadcn@latest add @glaze/team-members-block`
- Import: `import { TeamMembersBlock } from '@/components/blocks/team-members-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/team-members-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/team-members-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { TeamMembersBlock } from '@/components/blocks/team-members-block'

export function Example() {
  return <TeamMembersBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { TeamMembersBlock, type TeamMember } from '@/components/blocks/team-members-block'

export function Example({ initialMembers }: { initialMembers: TeamMember[] }) {
  const [members, setMembers] = React.useState(initialMembers)
  return (
    <TeamMembersBlock
      members={members}
      onMembersChange={setMembers}
    />
  )
}
```

## Props

### TeamMembersBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Members'` | Member list title |
| `subtitle?` | `string` | — | Subtitle (member breakdown or permission summary) |
| `members?` | `TeamMember[]` | — | Team members; pass it together with onMembersChange to control the list |
| `defaultMembers?` | `TeamMember[]` | `DEFAULT_MEMBERS` | Members the block starts with when it manages the list itself |
| `onMembersChange?` | `(members: TeamMember[], eventDetails: TeamMembersBlockChangeEventDetails) => void` | — | Called with the next list when a member is invited or a role changes |
| `seatLimit?` | `number` | `20` | Seat quota |
| `seatExpiryLabel?` | `string` | `'Renews 2026-12-31'` | Seat expiry text |
| `onInvite?` | `(member: TeamMember) => void` | — | Called with the new member when an invite is submitted |
| `onRoleChange?` | `(memberId: string, role: TeamMember['role']) => void` | — | Called with the member id and the new role when a role is picked |

### Types

**`TeamMember`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique member ID |
| `name` | `string` | Yes | Member name |
| `email` | `string` | Yes | Member email |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `role` | `'owner' \| 'admin' \| 'editor' \| 'viewer'` | Yes | Member role |
| `status` | `Status` | Yes | Online status |
| `statusLabel` | `string` | Yes | Status text |
| `lastActive` | `string` | Yes | Last active time |

- `TeamMembersBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [members-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/members-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
