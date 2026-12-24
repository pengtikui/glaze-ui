# SocialCreatorHubBlock

> Creator Bio & Social Hub — Creator bio card, multi-platform follower grid, portfolio gallery, audience trend, and tipping.

- Cross-platform follower grid with category filtering
- 2×2 interactive design gallery paired with growth chart
- Includes newsletter signup and tiered creator support

- Install: `npx shadcn@latest add @glaze/social-creator-hub-block`
- Import: `import { SocialCreatorHubBlock } from '@/components/blocks/social-creator-hub-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-creator-hub-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-creator-hub-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialCreatorHubBlock } from '@/components/blocks/social-creator-hub-block'

export function Example() {
  return <SocialCreatorHubBlock />
}
```

## Props

### SocialCreatorHubBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Block title (omit to skip the header bar and show the creator profile directly) |
| `subtitle?` | `string` | — | Block subtitle |
| `profile?` | `CreatorHubProfile` | `DEFAULT_PROFILE` | Creator profile and cross-platform accounts |
| `gallery?` | `CreatorHubGallery` | `DEFAULT_GALLERY` | Portfolio gallery config |
| `audienceChannels?` | `SocialAudienceTrendSeries[]` | `DEFAULT_CHANNELS` | Follower growth series per platform |
| `newsletter?` | `CreatorHubNewsletter` | `DEFAULT_NEWSLETTER` | Newsletter subscription card config |
| `support?` | `CreatorHubSupport` | `DEFAULT_SUPPORT` | Sponsorship card config |
| `availability?` | `CreatorHubAvailability` | `DEFAULT_AVAILABILITY` | Collaboration availability card config |
| `onPlatformClick?` | `(item: SocialHubPlatformItem) => void` | — | Called when a platform card is clicked |
| `onShare?` | `(url: string) => void` | — | Called with the profile link when share is pressed |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when the creator is followed or unfollowed |
| `onWorkSelect?` | `(item: GalleryShowcaseItem) => void` | — | Called with the work when a gallery item is opened |
| `onWorkLikeChange?` | `(id: string, liked: boolean) => void` | — | Called with the work ID when a gallery item is liked or unliked |
| `onGalleryFollowChange?` | `(following: boolean) => void` | — | Called when the gallery is followed or unfollowed |
| `onSubscribe?` | `(email: string) => void` | — | Called when a newsletter email is submitted |
| `onSupport?` | `(tier: string) => void` | — | Called when Sponsor is clicked |
| `onContact?` | `(email?: string) => void` | — | Called with the contact email when the availability card is pressed |

### Types

**`CreatorHubProfile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Creator name |
| `handle` | `string` | Yes | Main account handle |
| `bio` | `string` | Yes | Bio |
| `initials` | `string` | Yes | Avatar initials |
| `avatarHue` | `Hue` | No | Avatar hue |
| `verified` | `boolean` | No | Whether verified |
| `location` | `string` | No | City |
| `tags` | `string[]` | No | Role tags |
| `status` | `Status` | No | Online status |
| `statusLabel` | `string` | No | Status text |
| `totalAudience` | `string` | Yes | Total followers across platforms |
| `audienceDelta` | `string` | No | Followers gained in the last 30 days |
| `profileUrl` | `string` | No | Share link |
| `platforms` | `SocialHubPlatformItem[]` | Yes | Platform accounts |
| `featured` | `SocialHubFeaturedLink` | No | Pinned featured links at the bottom |

**`CreatorHubGallery`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Gallery title |
| `subtitle` | `string` | No | Subtitle data |
| `platform` | `SocialPlatformId` | No | Linked design platform |
| `items` | `GalleryShowcaseItem[]` | Yes | Works |

**`CreatorHubNewsletter`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | `SocialPlatformId` | No | Platform preset |
| `title` | `string` | Yes | Newsletter title |
| `description` | `string` | No | One-line description |
| `subscribers` | `string` | Yes | Subscriber count |
| `cadence` | `string` | No | Publishing frequency |
| `latestIssue` | `string` | No | Latest issue number |
| `readers` | `{ label: string; hue: Hue; src?: string }[]` | No | Subscriber avatars |

**`CreatorHubSupport`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | `SocialPlatformId` | No | Platform preset |
| `title` | `string` | Yes | Title |
| `subtitle` | `string` | No | Secondary text |
| `tiers` | `string[]` | Yes | Support tiers |
| `supporters` | `number` | No | Total supporters |
| `goalPercent` | `number` | No | Goal completion rate |
| `recentSupporters` | `{ label: string; hue: Hue; src?: string }[]` | No | Recent supporter avatars |

**`CreatorHubAvailability`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Status card label |
| `statusText` | `string` | Yes | Main status text |
| `description` | `string` | Yes | Additional note |
| `status` | `Status` | No | Status semantics |
| `email` | `string` | No | Contact email shown after the card is pressed |

## Built from

- Cards: [gallery-showcase-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gallery-showcase-card.md), [social-audience-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-audience-trend-card.md), [social-hub-banner-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-hub-banner-card.md), [social-newsletter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-newsletter-card.md), [social-support-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/social-support-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
