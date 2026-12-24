# PersonalOsDemoPage

> Page 14 · Personal Life OS — Daily focus dashboard, multi-platform creator profile, and community feed.

- Three views: Today, Creator Hub, and Community Feed
- Daily dashboard includes savings goal, weekend poll, and playlist switcher
- Creator view aggregates platform followers, portfolio gallery, and tipping

- Install: `npx shadcn@latest add @glaze/page-personal-os`
- Import: `import { PersonalOsDemoPage } from '@/components/pages/personal-os-demo'`
- Category: workspace
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/personal-os?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-personal-os.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { PersonalOsDemoPage } from '@/components/pages/personal-os-demo'

export default function Page() {
  return <PersonalOsDemoPage />
}
```

## Built from

- Blocks: [social-creator-hub-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/social-creator-hub-block.md), [social-feed-composer-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/social-feed-composer-block.md)
- Cards: [chat-preview-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/chat-preview-card.md), [checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/checklist-card.md), [clock-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/clock-card.md), [countdown-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/countdown-card.md), [event-ticket-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/event-ticket-card.md), [flight-route-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/flight-route-card.md), [gallery-showcase-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gallery-showcase-card.md), [habit-tracker-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/habit-tracker-card.md), [health-pulse-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/health-pulse-card.md), [media-player-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/media-player-card.md), [member-code-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/member-code-card.md), [mini-calendar-day-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/mini-calendar-day-card.md), [poll-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/poll-card.md), [pomodoro-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/pomodoro-card.md), [profile-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/profile-card.md), [quick-note-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-note-card.md), [savings-goal-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/savings-goal-card.md), [streak-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/streak-card.md), [water-intake-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/water-intake-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`
