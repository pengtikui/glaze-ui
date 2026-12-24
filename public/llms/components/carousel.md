# Carousel

> Horizontal or vertical set of slides to swipe through, built on Embla.

- Install: `npx shadcn@latest add @glaze/carousel`
- Import from: `@/components/ui/carousel`
- Exports: `useCarousel`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselControls`, `CarouselPrevious`, `CarouselNext`, `CarouselIndicators`, `CarouselIndicator`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `embla-carousel-react`
- Registry dependencies: `@glaze/button`, `@glaze/controllable`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/carousel.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/carousel-demo.json

## Usage

```tsx
import BicycleIcon from 'kubai-icons-react/icons/bicycle'
import LeafIcon from 'kubai-icons-react/icons/leaf'
import MountainIcon from 'kubai-icons-react/icons/mountain'
import SailboatIcon from 'kubai-icons-react/icons/sailboat'
import TentIcon from 'kubai-icons-react/icons/tent'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const TRIPS = [
  { name: 'Bamboo forest hike', days: '2 days, 1 night', price: '¥680', tone: 'mint', icon: <MountainIcon /> },
  { name: 'Island camping', days: '3 days, 2 nights', price: '¥1,280', tone: 'sky', icon: <TentIcon /> },
  { name: 'Lakeside bike tour', days: '2 days, 1 night', price: '¥760', tone: 'peach', icon: <BicycleIcon /> },
  { name: 'Tea garden visit', days: '1 day', price: '¥320', tone: 'lemon', icon: <LeafIcon /> },
  { name: 'Sailing lesson', days: '1 day', price: '¥450', tone: 'aqua', icon: <SailboatIcon /> },
] as const

export function Example() {
  return (
    <Carousel aria-label="Weekend trips" opts={{ align: 'start' }} className="max-w-2xl">
      <CarouselContent>
        {TRIPS.map((trip) => (
          <CarouselItem key={trip.name} className="basis-4/5 sm:basis-1/2">
            <Tile tone={trip.tone} className="h-full">
              <FeatureIcon hue={trip.tone}>{trip.icon}</FeatureIcon>
              <div>
                <div className="text-xl font-semibold tracking-tight">{trip.name}</div>
                <div className="mt-1 flex justify-between text-sm text-(--tile-soft)">
                  <span>{trip.days}</span>
                  <span className="font-medium">from {trip.price}</span>
                </div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}
```

## Examples

### Several at once

basis-* sets how many fit; slidesToScroll: "auto" pages by a full view.

```tsx
import CameraIcon from 'kubai-icons-react/icons/camera'
import CoffeeMachineIcon from 'kubai-icons-react/icons/coffee-machine'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import KeyboardIcon from 'kubai-icons-react/icons/keyboard'
import LampIcon from 'kubai-icons-react/icons/lamp'
import TentIcon from 'kubai-icons-react/icons/tent'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const PRODUCTS = [
  { name: 'Headphones', price: '¥1,299', icon: <HeadphonesIcon /> },
  { name: 'Keyboard', price: '¥599', icon: <KeyboardIcon /> },
  { name: 'Desk lamp', price: '¥239', icon: <LampIcon /> },
  { name: 'Instant camera', price: '¥749', icon: <CameraIcon /> },
  { name: 'Coffee machine', price: '¥899', icon: <CoffeeMachineIcon /> },
  { name: 'Two-person tent', price: '¥469', icon: <TentIcon /> },
]

export function Example() {
  return (
    <Carousel aria-label="You may also like" opts={{ align: 'start', slidesToScroll: 'auto' }}>
      <CarouselContent>
        {PRODUCTS.map((product) => (
          <CarouselItem key={product.name} className="basis-1/2 sm:basis-1/3">
            <Tile className="h-full">
              <FeatureIcon>{product.icon}</FeatureIcon>
              <div>
                <div className="text-sm text-glaze-n700">{product.name}</div>
                <div className="text-xl font-semibold tracking-tight">{product.price}</div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}
```

### Buttons in the header

useCarousel reads the current position and the total.

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const REVIEWS = [
  { name: 'Mia Zhou', room: 'Lake view king', text: 'The lake is right outside the window and breakfast was great. I’d book the same room again.' },
  { name: 'Leo Chen', room: 'Family suite', text: 'The front desk booked a boat tour for us. The kids loved it, and checkout was quick.' },
  { name: 'Lena Lin', room: 'Garden twin', text: 'Five minutes on foot from the station, quiet at night, and you can swap the pillows.' },
]

function CarouselCount() {
  const { value, count } = useCarousel()
  return (
    <span className="mr-1 text-xs text-glaze-n600">{count > 0 && `${value + 1} / ${count}`}</span>
  )
}

export function Example() {
  return (
    <Tile className="min-h-0 w-full max-w-md">
      <Carousel aria-labelledby="reviews-title">
        <div className="flex items-center gap-2">
          <h3 id="reviews-title" className="m-0 flex-1 text-xl font-semibold tracking-tight">
            Guest reviews
          </h3>
          <CarouselCount />
          <CarouselPrevious className="h-8 w-8" />
          <CarouselNext className="h-8 w-8" />
        </div>
        <CarouselContent>
          {REVIEWS.map((review) => (
            <CarouselItem key={review.name}>
              <p className="m-0 text-base text-glaze-n900">{review.text}</p>
              <p className="m-0 mt-3 text-sm text-glaze-n600">
                {review.name} · {review.room}
              </p>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Tile>
  )
}
```

### Controlled

```tsx
import * as React from 'react'
import BellRingIcon from 'kubai-icons-react/icons/bell-ring'
import CalendarCheckIcon from 'kubai-icons-react/icons/calendar-check'
import UsersIcon from 'kubai-icons-react/icons/users'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const TOUR = [
  { title: 'Create an event', text: 'Drag on the calendar to set the start and end.', icon: <CalendarCheckIcon /> },
  { title: 'Invite people', text: 'Type a name to see when everyone is free.', icon: <UsersIcon /> },
  { title: 'Turn on reminders', text: 'Get notified 10 minutes before a meeting.', icon: <BellRingIcon /> },
]

export function Example() {
  const [step, setStep] = React.useState(0)
  const last = step === TOUR.length - 1

  return (
    <Tile className="w-full max-w-sm gap-5">
      <Carousel aria-label="Getting started" value={step} onValueChange={setStep}>
        <CarouselContent>
          {TOUR.map((item) => (
            <CarouselItem key={item.title} className="flex flex-col items-center text-center">
              <FeatureIcon size="xl">{item.icon}</FeatureIcon>
              <h3 className="m-0 mt-4 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="m-0 mt-1 text-sm text-glaze-n600">{item.text}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControls>
          <CarouselIndicators />
        </CarouselControls>
      </Carousel>
      <div className="flex justify-between">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>{last ? 'Start over' : 'Next'}</Button>
      </div>
    </Tile>
  )
}
```

### Loop

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const BANNERS = [
  { title: '$50 off orders over $300', text: 'Jan 5 – Jan 12', tone: 'ink' },
  { title: 'Free shipping on your first order', text: 'Within 7 days of signing up', tone: 'lilac-dark' },
  { title: 'Up to $800 for your old device', text: 'Phones, tablets, and laptops', tone: 'aqua-dark' },
] as const

export function Example() {
  return (
    <Carousel aria-label="Promotions" opts={{ loop: true }} className="glaze-on-dark max-w-2xl">
      <CarouselContent>
        {BANNERS.map((banner) => (
          <CarouselItem key={banner.title}>
            <Tile
              tone={banner.tone}
              className="h-full items-center justify-center px-16 text-center"
            >
              <div className="text-2xl font-semibold tracking-tight">{banner.title}</div>
              <div className="mt-2 text-sm text-(--tile-soft)">{banner.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        variant="dark-surface"
        className="absolute top-1/2 left-4 -translate-y-1/2"
      />
      <CarouselNext
        variant="dark-surface"
        className="absolute top-1/2 right-4 -translate-y-1/2"
      />
      <CarouselIndicators className="absolute inset-x-0 bottom-3" />
    </Carousel>
  )
}
```

### Vertical

CarouselContent needs a fixed height.

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const NOTICES = [
  { title: 'Elevator maintenance', text: 'Dec 26, 9:00 – 12:00, Building 2', time: 'Today' },
  { title: 'Water shutoff', text: 'Dec 27, 14:00 – 17:00, all buildings', time: 'Yesterday' },
  { title: 'Parcel lockers moved', text: 'Now next to the south gate', time: 'Dec 21' },
  { title: 'New Year’s Day hours', text: 'Front desk open 8:00 – 20:00', time: 'Dec 20' },
]

export function Example() {
  return (
    <Carousel
      aria-label="Building notices"
      orientation="vertical"
      opts={{ align: 'start' }}
      className="max-w-lg"
    >
      <CarouselContent className="h-64">
        {NOTICES.map((notice) => (
          <CarouselItem key={notice.title} className="basis-1/2">
            <Tile className="h-full min-h-0 justify-center gap-1 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold">{notice.title}</span>
                <span className="text-xs text-glaze-n600">{notice.time}</span>
              </div>
              <div className="text-sm text-glaze-n600">{notice.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}
```

## When to Use & Alternatives

- Browsing a set of similar items in limited space: recommended products, promotions, reviews, or onboarding screens

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md) | There is room to show every card at once |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | Panels have names and users jump straight to one of them |
| [ScrollArea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md) | Content scrolls freely, without snapping or paging buttons |
| [Stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md) | Ordered steps that need to show completion status |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between buttons, indicators, and slide content; focusing an off-screen slide scrolls to it |
| `← / →` | Go to the previous or next slide while focus is inside the carousel; swapped in right-to-left layouts |
| `↑ / ↓` | Go to the previous or next slide in a vertical carousel |

- **Reduced Motion**: Paging jumps straight to the target slide when the system prefers reduced motion

## API Reference

### useCarousel

Hook; see the examples above.

### Carousel

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current position, starting at 0 (controlled) |
| `defaultValue?` | `number` | `0` | Initial position, starting at 0 (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: CarouselChangeEventDetails) => void` | — | Called when the position changes; cancel it to go back |
| `orientation?` | `CarouselOrientation` | `'horizontal'` | Scroll direction; vertical needs a fixed height on CarouselContent |
| `opts?` | `CarouselOptions` | — | Embla options, e.g. `loop`, `align`, `slidesToScroll`, `dragFree` |
| `plugins?` | `CarouselPlugins` | — | Embla plugins, e.g. autoplay |
| `setApi?` | `(api: CarouselApi) => void` | — | Receives the Embla API once it is ready |

### CarouselContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### CarouselItem

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### CarouselControls

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### CarouselPrevious

No props.

### CarouselNext

No props.

### CarouselIndicators

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### CarouselIndicator

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Position to go to, starting at 0 |

### Types

**`CarouselState`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `number` | Yes | Current position, starting at 0 |
| `count` | `number` | Yes | Number of positions; fewer than the slides when several show at once |
| `canScrollPrev` | `boolean` | Yes | — |
| `canScrollNext` | `boolean` | Yes | — |

**`CarouselContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `api` | `CarouselApi \| undefined` | Yes | Embla API; undefined until mounted |
| `orientation` | `CarouselOrientation` | Yes | — |
| `scrollPrev` | `(event?: Event \| React.SyntheticEvent) => void` | Yes | Pass the event behind the move, and `onValueChange` reports it |
| `scrollNext` | `(event?: Event \| React.SyntheticEvent) => void` | Yes | — |
| `scrollTo` | `(value: number, event?: Event \| React.SyntheticEvent) => void` | Yes | — |

- `CarouselApi` = `NonNullable<UseEmblaCarouselType[1]>`
- `CarouselOptions` = `Omit< NonNullable<EmblaParameters[0]>, 'axis' \| 'direction' \| 'startIndex' >` — Embla options. Set the axis with `orientation`, the start with `defaultValue`, and RTL with `<DirectionProvider>`.
- `CarouselPlugins` = `NonNullable<EmblaParameters[1]>`
- `CarouselOrientation` = `'horizontal' \| 'vertical'`
- `CarouselChangeEventDetails` = `ChangeEventDetails<'drag' \| 'trigger-press' \| 'keyboard' \| 'none'>` — `none` when code moved it, such as an autoplay plugin

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-orientation` | Scroll direction (horizontal | vertical) |
| `data-active` | Present on the indicator of the current position |

### CSS Variables

- `--tile-accent`
- `--tile-track`
