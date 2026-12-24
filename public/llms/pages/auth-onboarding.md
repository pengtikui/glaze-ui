# AuthOnboardingPage

> Page 05 · Auth & Onboarding Portal — Sign-in screen, four-step workspace onboarding wizard, and session recovery.

- Connects Sign In, 4-step Onboarding, and Security Recovery flows
- Supports password, 6-digit OTP, and Passkey authentication
- Active device session management and recovery codes

- Install: `npx shadcn@latest add @glaze/page-auth-onboarding`
- Import: `import { AuthOnboardingPage } from '@/components/pages/auth-onboarding-page'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/auth-onboarding?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-auth-onboarding.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { AuthOnboardingPage } from '@/components/pages/auth-onboarding-page'

export default function Page() {
  return <AuthOnboardingPage />
}
```

## Built from

- Blocks: [auth-login-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/auth-login-block.md), [auth-onboarding-wizard-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/auth-onboarding-wizard-block.md), [auth-security-recovery-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/auth-security-recovery-block.md)
- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
