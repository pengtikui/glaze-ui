# VideoMeetingPage

> Page 42 · Video Meeting — A call with a video grid, screen sharing, and live captions.

- Switch between grid and speaker view
- Captions follow the speaker and stay readable
- Raise a hand, mute, and share a screen

- Install: `npx shadcn@latest add @glaze/page-video-meeting`
- Import: `import { VideoMeetingPage } from '@/components/pages/video-meeting-page'`
- Category: app
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/video-meeting?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-video-meeting.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { VideoMeetingPage } from '@/components/pages/video-meeting-page'

export default function Page() {
  return <VideoMeetingPage />
}
```

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [count-badge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
