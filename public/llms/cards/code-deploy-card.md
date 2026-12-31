# CodeDeployCard

> Deployment Status (W22) — Repository · branch · commit SHA · build duration

- Install: `npx shadcn@latest add @glaze/code-deploy-card`
- Import: `import { CodeDeployCard } from '@/components/cards/code-deploy-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/code-deploy-card.json

## Usage

```tsx
import { CodeDeployCard } from '@/components/cards/code-deploy-card'

export function Example() {
  return (
    <CodeDeployCard
      tone="white"
      repo="web-console"
      branch="main"
      commit="f48d29a"
      duration="34s"
      status="normal"
    />
  )
}
```

## Props

### CodeDeployCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `repo` | `string` | — | Repository name |
| `branch` | `string` | — | Deployed branch |
| `commit` | `string` | — | Commit hash or message, truncated to one line |
| `duration` | `string` | — | Formatted build time, e.g. 1m 24s |
| `status?` | `Status` | `'normal'` | Status color of the pill |
| `statusLabel?` | `string` | `'Deployed'` | Text of the status pill |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
