# MailDeskPage

> Page 01 · Mail & Support Desk — Three-pane mail interface with built-in notification center and approval queue.

- Collapsible icon Sidebar with Resizable dual-pane layout
- Unifies notifications and approvals with synchronized unread badges
- Built-in compose modal and inline quick reply

- Install: `npx shadcn@latest add @glaze/page-mail-desk`
- Import: `import { MailDeskPage } from '@/components/pages/mail-desk-page'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/mail-desk?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-mail-desk.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { MailDeskPage } from '@/components/pages/mail-desk-page'

export default function Page() {
  return <MailDeskPage />
}
```

## Built from

- Blocks: [notifications-inbox-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/notifications-inbox-block.md), [workspace-approval-center-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-approval-center-block.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [resizable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/resizable.md), [scroll-area](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md), [sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
