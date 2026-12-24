# AuthLoginBlock

> Auth Login Split Block — Split-screen sign-in form supporting password, verification code, and Passkey.

- Switch between password and 2FA verification code modes
- Live form validation with TanStack Form
- Dark brand panel paired with a white form card

- Install: `npx shadcn@latest add @glaze/auth-login-block`
- Import: `import { AuthLoginBlock } from '@/components/blocks/auth-login-block'`
- Category: auth
- Preview route on the docs site: `/view/blocks/auth-login-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/auth-login-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'

export function Example() {
  return <AuthLoginBlock />
}
```

## Props

### AuthLoginBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Sign in'` | Sign-in form title |
| `subtitle?` | `string` | — | Brand subtitle on the left |
| `brandName?` | `string` | `'Cloudsail'` | Brand name on the left |
| `headline?` | `string` | `'Welcome back'` | Brand headline on the left |
| `statusLabel?` | `string` | `'SSO ready'` | Status label text on the left |
| `highlights?` | `AuthLoginHighlight[]` | `DEFAULT_HIGHLIGHTS` | Brand metrics on the left |
| `defaultMode?` | `'password' \| 'otp'` | `'password'` | Default sign-in method |
| `defaultEmail?` | `string` | `'alex@cloudsail.io'` | Email address prefilled by default |
| `onSuccess?` | `(payload: AuthLoginPayload) => void` | — | Called with what the user entered once the form passes validation |
| `onSendOtp?` | `(email: string) => void` | — | Called when the get verification code button is clicked |
| `onForgotPassword?` | `(email: string) => void` | — | Called when forgot password is clicked |
| `onPasskeyLogin?` | `() => void` | — | Called when Passkey sign-in is clicked |

### Types

**`AuthLoginPayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `'password' \| 'otp'` | Yes | Sign-in method in use when the form was submitted |
| `email` | `string` | Yes | — |
| `password` | `string` | Yes | Password the user typed; empty when signing in with a code |
| `code` | `string` | Yes | Six-digit verification code; empty when signing in with a password |
| `remember` | `boolean` | Yes | Whether staying signed in for 30 days is checked |

**`AuthLoginHighlight`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Metric name |
| `value` | `string` | Yes | Metric value |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [otp-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md), [password-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
