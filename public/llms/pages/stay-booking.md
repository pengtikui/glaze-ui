# StayBookingPage

> Page 34 · Stay Booking — Photo mosaic, rooms, a map of the area, and booking.

- Five-photo mosaic that opens full screen
- Dates, guests, and room update the total
- 10% off from five nights

- Install: `npx shadcn@latest add @glaze/page-stay-booking`
- Import: `import { StayBookingPage } from '@/components/pages/stay-booking-page'`
- Category: life
- Color mode and palette: expressive / `botanical` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/stay-booking?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-stay-booking.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { StayBookingPage } from '@/components/pages/stay-booking-page'

export default function Page() {
  return <StayBookingPage />
}
```

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [lightbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/lightbox.md), [radio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio.md), [radio-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md), [rating](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rating.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`, `kubai-icons-react`
