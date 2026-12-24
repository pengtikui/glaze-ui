# SiteFooterBlock

> Site Footer — Dark footer with the brand name across the bottom.

- Newsletter sign-up with validation
- Language picker
- Links to social accounts

- Install: `npx shadcn@latest add @glaze/site-footer-block`
- Import: `import { SiteFooterBlock } from '@/components/blocks/site-footer-block'`
- Category: site
- Preview route on the docs site: `/view/blocks/site-footer-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/site-footer-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SiteFooterBlock } from '@/components/blocks/site-footer-block'

export function Example() {
  return <SiteFooterBlock />
}
```

## Props

### SiteFooterBlock

Also takes the props of [Tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<TileProps, 'tone' \| 'size' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand?` | `string` | `'Shiftwell'` | Also drawn at full width along the bottom edge |
| `columns?` | `SiteFooterColumn[]` | `DEFAULT_COLUMNS` | Link columns of the site map |
| `newsletterTitle?` | `string` | `'One email a month on running a shift team'` | Heading above the email field |
| `languages?` | `{ value: string; label: string }[]` | `DEFAULT_LANGUAGES` | Languages offered in the select at the bottom |
| `defaultLanguage?` | `string` | `'en'` | `value` of the language selected at first |
| `social?` | `{ platform: SocialPlatformId; href: string }[]` | `DEFAULT_SOCIAL` | Social accounts linked below the email field |
| `legal?` | `string[]` | `DEFAULT_LEGAL` | Copyright, registration number and other legal lines |
| `onSubscribe?` | `(email: string) => void` | — | Called with a valid email address |
| `onLanguageChange?` | `(language: string) => void` | — | Called with the `value` of the language picked in the select |

### Types

**`SiteFooterColumn`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | — |
| `links` | `{ label: string; href: string; badge?: string }[]` | Yes | Links under the title; `badge` is a short tag after the label, such as a count |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
