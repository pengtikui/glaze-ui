# SiteHeaderBlock

> Site Header & Hero — Navigation with dropdown panels above a large headline.

- Dropdown panels with a picture
- Menu moves into a drawer on phones
- Light and dark switch

- Install: `npx shadcn@latest add @glaze/site-header-block`
- Import: `import { SiteHeaderBlock } from '@/components/blocks/site-header-block'`
- Category: site
- Preview route on the docs site: `/view/blocks/site-header-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/site-header-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SiteHeaderBlock } from '@/components/blocks/site-header-block'

export function Example() {
  return <SiteHeaderBlock />
}
```

## Props

### SiteHeaderBlock

Also takes the props of [Tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<TileProps, 'title' \| 'size' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand?` | `string` | `'Outland'` | Brand name in the top-left corner |
| `menu?` | `SiteHeaderMenu[]` | `DEFAULT_MENU` | Top-level menu; an entry with `links` opens a panel |
| `title?` | `string[]` | `['Off work Friday,', 'asleep in the hills']` | Headline; each string is a line of its own |
| `description?` | `string` | `'Rent a tent, sleeping bags, and a stove by the day. Pick up on the way home, return on Monday.'` | Sentence under the headline |
| `action?` | `{ label: string; href: string }` | `{ label: 'Choose gear', href: '#gear' }` | Main call to action |
| `secondaryAction?` | `{ label: string; href: string }` | `{ label: 'Find a campsite', href: '#camps' }` | Second call to action, shown as a text button |
| `picture?` | `{ src: string; alt: string }` | `{ src: SCENES.dawn, alt: 'Mountains at sunrise' }` | Large picture that runs off the right edge |
| `facts?` | `{ value: string; label: string }[]` | `DEFAULT_FACTS` | Facts along the bottom of the hero |
| `onSignIn?` | `() => void` | — | Called when the sign-in button is pressed, in the header or in the mobile drawer |

### Types

**`SiteHeaderMenu`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Text of the menu entry; also its key, so keep it unique |
| `href` | `string` | No | Link of an entry without a panel |
| `links` | `{ label: string; meta: string; href: string; icon: React.ReactNode; hue: Hue }[]` | No | Links inside the panel, each with a Kubai icon and a line of detail |
| `feature` | `{ title: string; meta: string; href: string; picture: string }` | No | Picture link beside the panel's links |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [navigation-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/navigation-menu.md), [theme-toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/theme-toggle.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
