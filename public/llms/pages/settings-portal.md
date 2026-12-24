# SettingsPortalPage

> Page 04 · Workspace Settings & Billing — Account security, roles and permissions, billing, API keys, integrations, and audit log.

- 7 settings sections composing 9 workspace blocks
- Covers account security, RBAC permission matrix, and audit logs
- Includes subscription billing, API/Webhooks, and integrations directory

- Install: `npx shadcn@latest add @glaze/page-settings-portal`
- Import: `import { SettingsPortalPage } from '@/components/pages/settings-portal-page'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/settings-portal?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-settings-portal.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { SettingsPortalPage } from '@/components/pages/settings-portal-page'

export default function Page() {
  return <SettingsPortalPage />
}
```

## Built from

- Blocks: [audit-log-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/audit-log-block.md), [auth-security-recovery-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/auth-security-recovery-block.md), [billing-usage-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/billing-usage-block.md), [pricing-comparison-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/pricing-comparison-block.md), [roles-permissions-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/roles-permissions-block.md), [settings-account-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/settings-account-block.md), [settings-api-webhooks-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/settings-api-webhooks-block.md), [settings-integrations-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/settings-integrations-block.md), [team-members-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/team-members-block.md)
- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
