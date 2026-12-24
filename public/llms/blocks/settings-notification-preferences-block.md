# SettingsNotificationPreferencesBlock

> Notification Preferences — Choose which notifications arrive through which channel.

- Matrix of topics and channels
- Required notifications stay on
- Quiet hours

- Install: `npx shadcn@latest add @glaze/settings-notification-preferences-block`
- Import: `import { SettingsNotificationPreferencesBlock } from '@/components/blocks/settings-notification-preferences-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/settings-notification-preferences-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/settings-notification-preferences-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SettingsNotificationPreferencesBlock } from '@/components/blocks/settings-notification-preferences-block'

export function Example() {
  return <SettingsNotificationPreferencesBlock />
}
```

## Props

### SettingsNotificationPreferencesBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'defaultValue' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Notifications'` | Heading above the topic rows |
| `channels?` | `NotificationChannel[]` | `DEFAULT_CHANNELS` | Delivery channels, one checkbox column each |
| `groups?` | `NotificationTopicGroup[]` | `DEFAULT_GROUPS` | Topic groups, one row per topic |
| `defaultValue?` | `Record<string, string[]>` | `DEFAULT_VALUE` | Channel IDs turned on for each topic ID |
| `defaultQuietHours?` | `boolean` | `true` | Whether quiet hours start switched on |
| `defaultQuietFrom?` | `string` | `'22:00'` | Hour quiet hours begin at to start with, as `HH:00` |
| `defaultQuietTo?` | `string` | `'08:00'` | Hour quiet hours end at to start with, as `HH:00` |
| `onSave?` | `(preferences: NotificationPreferences) => void` | — | Called with all settings when saved |

### Types

**`NotificationChannel`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | — |
| `icon` | `Icon` | Yes | Phosphor icon shown above the column |

**`NotificationTopicGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Group name; also the key of the group, so it has to be unique |
| `topics` | `{ id: string label: string /** Always sent; its checkboxes cannot be cleared */ required?: boolean }[]` | Yes | — |

**`NotificationPreferences`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `topics` | `Record<string, string[]>` | Yes | Channel IDs turned on for each topic ID |
| `quietHours` | `boolean` | Yes | Whether notifications are held during quiet hours |
| `quietFrom` | `string` | Yes | Hour quiet hours begin, as `HH:00` |
| `quietTo` | `string` | Yes | Hour quiet hours end, as `HH:00` |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
