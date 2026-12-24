# DirectionProvider

> Sets left-to-right (LTR) or right-to-left (RTL) reading direction.

- Install: `npx shadcn@latest add @glaze/direction-provider`
- Import from: `@/components/ui/direction-provider`
- Exports: `DirectionProvider`
- Built on: `@base-ui/react/direction-provider` ([Base UI docs](https://base-ui.com/react/utils/direction-provider.md))
- npm dependencies: `@base-ui/react`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/direction-provider.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/direction-provider-demo.json

## Usage

```tsx
import * as React from 'react'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [rtl, setRtl] = React.useState(false)
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        Right to left
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'}>
          <Slider defaultValue={62}>
            <div className="flex items-center justify-between">
              <SliderLabel>Volume</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </DirectionProvider>
    </div>
  )
}
```

## Examples

### RTL support

In addition to direction, set dir="rtl" on the outer container element.

```tsx
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Input } from '@/components/ui/input'
import { Progress, ProgressValue } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-4">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">لوحة التحكم</TabsTrigger>
            <TabsTrigger value="b">التحليلات</TabsTrigger>
          </TabsList>
        </Tabs>
        <Input placeholder="ابحث..." />
        <Progress value={74}>
          <ProgressValue />
        </Progress>
      </div>
    </DirectionProvider>
  )
}
```

### Direction comparison

```tsx
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <DirectionProvider direction="ltr">
        <Slider dir="ltr" defaultValue={70}>
          <div className="flex items-center justify-between">
            <SliderLabel>Progress</SliderLabel>
            <SliderValue />
          </div>
          <SliderControl />
        </Slider>
      </DirectionProvider>
      <DirectionProvider direction="rtl">
        <Slider dir="rtl" defaultValue={70}>
          <div className="flex items-center justify-between">
            <SliderLabel>التقدم</SliderLabel>
            <SliderValue />
          </div>
          <SliderControl />
        </Slider>
      </DirectionProvider>
    </div>
  )
}
```

## API Reference

### DirectionProvider

No props.
