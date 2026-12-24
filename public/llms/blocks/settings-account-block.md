# SettingsAccountBlock

> Account & Security Settings — Account profile, two-factor authentication, and notification preferences.

- Tabbed layout separating profile, security, and alerts
- Interactive MFA binding powered by OTPField
- Integrates QuickSettingsCard and destructive AlertDialog

- Install: `npx shadcn@latest add @glaze/settings-account-block`
- Import: `import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/settings-account-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/settings-account-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'

export function Example() {
  return <SettingsAccountBlock />
}
```

## Props

### SettingsAccountBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Account settings'` | Block title |
| `subtitle?` | `string` | — | Subtitle (account email or role summary) |
| `defaultTab?` | `'profile' \| 'security' \| 'notifications'` | `'profile'` | Initially active settings tab |
| `defaultProfile?` | `AccountProfile` | `DEFAULT_PROFILE` | Initial profile data |
| `timezones?` | `AccountTimezone[]` | `DEFAULT_TIMEZONES` | Time zones offered in the profile form |
| `mfaEnabled?` | `boolean` | — | Whether two-factor authentication is on; pass it with onMfaEnabledChange to control it |
| `defaultMfaEnabled?` | `boolean` | `false` | Whether two-factor authentication is initially on |
| `onMfaEnabledChange?` | `(enabled: boolean, eventDetails: SettingsAccountBlockChangeEventDetails) => void` | — | Called with the next state when two-factor authentication is turned on |
| `mfaSecret?` | `string` | `'JBSWY3DPEHPK3PXP'` | Secret for the authenticator app, also shown as a QR code |
| `mfaIssuer?` | `string` | `'Cloudsail'` | Service name the authenticator app shows next to the account |
| `activeDevicesCount?` | `number` | `4` | Number of other signed-in devices |
| `notifications?` | `QuickSettingItem[]` | `DEFAULT_NOTIFICATIONS` | Notification channel toggles |
| `onSave?` | `(profile: AccountProfile) => void` | — | Called when the profile is saved |
| `onEnableMfa?` | `(code: string) => void` | — | Called when two-factor authentication is turned on |
| `onSignOutDevices?` | `() => void` | — | Called when signing out of all other devices is confirmed |
| `onNotificationChange?` | `(id: string, checked: boolean) => void` | — | Called when a notification toggle changes |

### Types

**`AccountTimezone`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Time zone ID stored on the profile |
| `label` | `string` | Yes | Name shown in the select |

**`AccountProfile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `displayName` | `string` | Yes | Full name |
| `email` | `string` | Yes | Email address |
| `phone` | `string` | Yes | Phone number in international form, such as `+8613800138000` |
| `timezone` | `string` | Yes | Time zone ID |
| `bio` | `string` | Yes | Bio |
| `avatarHue` | `Hue` | No | Avatar hue |

- `SettingsAccountBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- Cards: [quick-settings-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-settings-card.md)
- UI components: [alert-dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md), [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [otp-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md), [phone-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/phone-field.md), [qr-code](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
