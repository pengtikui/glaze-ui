# AuthSecurityRecoveryBlock

> Security Recovery & Sessions — OTP verification, Passkey credentials, and active device session revocation.

- 6-digit OTP verification and password reset flow
- Add and remove registered Passkey devices
- One-click sign-out for active device sessions

- Install: `npx shadcn@latest add @glaze/auth-security-recovery-block`
- Import: `import { AuthSecurityRecoveryBlock } from '@/components/blocks/auth-security-recovery-block'`
- Category: auth
- Preview route on the docs site: `/view/blocks/auth-security-recovery-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/auth-security-recovery-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AuthSecurityRecoveryBlock } from '@/components/blocks/auth-security-recovery-block'

export function Example() {
  return <AuthSecurityRecoveryBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AuthSecurityRecoveryBlock, type SecurityPasskeyItem, type SecuritySessionItem } from '@/components/blocks/auth-security-recovery-block'

export function Example({ initialPasskeys, initialSessions }: { initialPasskeys: SecurityPasskeyItem[]; initialSessions: SecuritySessionItem[] }) {
  const [passkeys, setPasskeys] = React.useState(initialPasskeys)
  const [sessions, setSessions] = React.useState(initialSessions)
  return (
    <AuthSecurityRecoveryBlock
      passkeys={passkeys}
      onPasskeysChange={setPasskeys}
      sessions={sessions}
      onSessionsChange={setSessions}
    />
  )
}
```

## Props

### AuthSecurityRecoveryBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Account security and recovery'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (account or status info) |
| `accountEmail?` | `string` | `'lin.zhixia@xinglan.io'` | Email of the protected account |
| `expectedOtp?` | `string` | `'248910'` | Sample two-step verification code |
| `defaultTab?` | `'password' \| 'passkeys'` | `'password'` | Security tab active by default |
| `passkeys?` | `SecurityPasskeyItem[]` | — | Bound passkeys; pass it together with onPasskeysChange to control the list |
| `defaultPasskeys?` | `SecurityPasskeyItem[]` | `DEFAULT_PASSKEYS` | Passkeys the block starts with when it manages the list itself |
| `onPasskeysChange?` | `(passkeys: SecurityPasskeyItem[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void` | — | Called with the next list when a passkey is added or removed |
| `sessions?` | `SecuritySessionItem[]` | — | Signed-in devices; pass it together with onSessionsChange to control the list |
| `defaultSessions?` | `SecuritySessionItem[]` | `DEFAULT_SESSIONS` | Device sessions the block starts with when it manages the list itself |
| `onSessionsChange?` | `(sessions: SecuritySessionItem[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void` | — | Called with the next list when one session or all other sessions are signed out |
| `recoveryCodes?` | `string[]` | — | Recovery codes; pass it together with onRecoveryCodesChange to control them |
| `defaultRecoveryCodes?` | `string[]` | `DEFAULT_RECOVERY_CODES` | Recovery codes the block starts with when it manages them itself |
| `onRecoveryCodesChange?` | `(recoveryCodes: string[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void` | — | Called with the new codes when they are regenerated |
| `onVerify?` | `(code: string, ok: boolean) => void` | — | Called with the code and whether it matched when the verification check completes |
| `onResetPassword?` | `(password: string) => void` | — | Called with the new password when the reset form passes its checks |
| `onSendResetLink?` | `(email: string) => void` | — | Called with the account email when a reset link is requested |
| `onRevokeSession?` | `(sessionId: string) => void` | — | Called with the session id for each session that is signed out |

### Types

**`SecurityPasskeyItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique credential ID |
| `name` | `string` | Yes | Device or key name |
| `platform` | `string` | Yes | Platform and sync method |
| `lastUsed` | `string` | Yes | Last used time |
| `createdAt` | `string` | Yes | Date added |

**`SecuritySessionItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique session ID |
| `device` | `string` | Yes | Device name |
| `deviceType` | `'desktop' \| 'laptop' \| 'mobile'` | Yes | Device type |
| `client` | `string` | Yes | Browser or client |
| `location` | `string` | Yes | Sign-in city and IP |
| `lastActive` | `string` | Yes | Last active time |
| `current` | `boolean` | No | Whether this is the current session |

- `AuthSecurityRecoveryBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'keyboard'>`

## Built from

- Cards: [otp-verify-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/otp-verify-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [password-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
