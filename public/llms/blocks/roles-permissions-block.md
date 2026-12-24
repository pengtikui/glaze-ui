# RolesPermissionsBlock

> Roles & Permissions — Role switcher, grouped permission toggles, and floating container save bar.

- Permission toggle matrix grouped by business domain
- Tracks pending edits and floats an ActionBar automatically
- One-click save or discard for uncommitted changes

- Install: `npx shadcn@latest add @glaze/roles-permissions-block`
- Import: `import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/roles-permissions-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/roles-permissions-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'

export function Example() {
  return <RolesPermissionsBlock />
}
```

## Props

### RolesPermissionsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Roles and permissions'` | Block title |
| `subtitle?` | `string` | — | Subtitle; defaults to a role and member summary |
| `roles?` | `RoleDefinition[]` | `DEFAULT_ROLES` | Roles |
| `permissionGroups?` | `PermissionGroup[]` | `DEFAULT_PERMISSION_GROUPS` | Permission groups |
| `matrix?` | `PermissionMatrix` | — | Saved permission matrix; pass it together with onMatrixChange to control it |
| `defaultMatrix?` | `PermissionMatrix` | `DEFAULT_MATRIX` | Initial permission matrix, keyed by role ID |
| `onMatrixChange?` | `(matrix: PermissionMatrix, eventDetails: RolesPermissionsBlockChangeEventDetails) => void` | — | Called with the next matrix when permission changes are saved |
| `defaultRoleId?` | `string` | — | Initially selected role ID |
| `onRoleChange?` | `(roleId: string) => void` | — | Called when the current role changes |
| `onSave?` | `(matrix: PermissionMatrix, changedCount: number) => void` | — | Called when permission changes are saved |

### Types

**`RoleDefinition`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique role ID |
| `name` | `string` | Yes | Role name |
| `members` | `number` | Yes | Number of members in the role |
| `hue` | `Hue` | Yes | Tag hue |

**`PermissionItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Yes | Permission key |
| `label` | `string` | Yes | Permission display name |
| `scope` | `string` | Yes | Permission scope ID |

**`PermissionGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `group` | `string` | Yes | Group name |
| `items` | `PermissionItem[]` | Yes | Permissions in the group |

- `RolesPermissionsBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`
- `PermissionMatrix` = `Record<string, Record<string, boolean>>` — Permission toggle matrix keyed by role ID

## Built from

- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
