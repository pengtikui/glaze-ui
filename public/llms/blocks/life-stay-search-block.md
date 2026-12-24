# LifeStaySearchBlock

> Stay Search — Search by place, dates, and guests, with results on a map.

- List and map prices highlight together
- Filter by amenities and price
- Placeholders while loading

- Install: `npx shadcn@latest add @glaze/life-stay-search-block`
- Import: `import { LifeStaySearchBlock } from '@/components/blocks/life-stay-search-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-stay-search-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-stay-search-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeStaySearchBlock } from '@/components/blocks/life-stay-search-block'

export function Example() {
  return <LifeStaySearchBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { LifeStaySearchBlock } from '@/components/blocks/life-stay-search-block'

type Props = React.ComponentProps<typeof LifeStaySearchBlock>

export function Example({ initialFavoriteIds }: { initialFavoriteIds: NonNullable<Props['favoriteIds']> }) {
  const [favoriteIds, setFavoriteIds] = React.useState(initialFavoriteIds)
  return (
    <LifeStaySearchBlock
      favoriteIds={favoriteIds}
      onFavoriteIdsChange={setFavoriteIds}
    />
  )
}
```

## Props

### LifeStaySearchBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'onSelect'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stays?` | `LifeStay[]` | `DEFAULT_STAYS` | Stays to search through; the list and the map show the ones that match |
| `places?` | `string[]` | `DEFAULT_PLACES` | Places suggested while typing |
| `amenities?` | `string[]` | `DEFAULT_AMENITIES` | Amenities offered as filters, matched against each stay |
| `favoriteIds?` | `string[]` | — | Ids of the favorite stays; pass it together with onFavoriteIdsChange to control the list |
| `defaultFavoriteIds?` | `string[]` | `DEFAULT_FAVORITE_IDS` | Ids of the favorite stays at the start when the block manages the list itself |
| `onFavoriteIdsChange?` | `(ids: string[], eventDetails: LifeStaySearchBlockChangeEventDetails) => void` | — | Called with the next ids when the heart of a stay is pressed |
| `defaultPlace?` | `string` | `''` | Destination the search field starts with |
| `defaultDates?` | `DateRange` | `DEFAULT_DATES` | Check-in and check-out dates the picker starts with |
| `currency?` | `string` | `'$'` | Currency symbol before every price |
| `priceRange?` | `[number, number]` | `[300, 1300]` | Lowest and highest price of the slider |
| `pageSize?` | `number` | `4` | Stays per page of the list |
| `onStaySelect?` | `(stay: LifeStay) => void` | — | Called with the stay when it is pressed in the list or on the map |
| `onSearch?` | `(query: { place: string; dates: DateRange \| null; guests: number }) => void` | — | Called with the destination, dates and guest count when the search form is submitted |

### Types

**`LifeStay`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique stay id |
| `name` | `string` | Yes | Name of the stay |
| `place` | `string` | Yes | Area the stay is in, matched against the destination searched for |
| `meta` | `string` | Yes | Rooms, beds and similar facts |
| `price` | `number` | Yes | Price per night |
| `rating` | `number` | Yes | Average rating |
| `reviews` | `number` | Yes | Number of reviews |
| `guests` | `number` | Yes | Most guests allowed |
| `amenities` | `string[]` | Yes | Amenities of the stay, matched against the amenity filters |
| `picture` | `string` | Yes | Picture URL |
| `x` | `number` | Yes | Position on the map, in percent from the left |
| `y` | `number` | Yes | Position on the map, in percent from the top |

- `LifeStaySearchBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [autocomplete](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [checkbox-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [pagination](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pagination.md), [skeleton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/skeleton.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/scenes`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
