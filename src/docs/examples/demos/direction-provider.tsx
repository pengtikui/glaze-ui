import * as React from 'react'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Input } from '@/components/ui/input'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function DirectionHeroDemo() {
  const [rtl, setRtl] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        <span>从右到左</span>
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'} className="rounded-inner bg-glaze-n25 p-4">
          <Slider defaultValue={62}>
            <div className="flex items-center justify-between">
              <SliderLabel>音量</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </DirectionProvider>
    </div>
  )
}

function DirectionMultiComponentsDemo() {
  const [rtl, setRtl] = React.useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        <span>从右到左</span>
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'} className="flex flex-col gap-4 rounded-inner bg-glaze-n25 p-5">
          <Tabs defaultValue="a">
            <TabsList>
              <TabsTrigger value="a">لوحة التحكم</TabsTrigger>
              <TabsTrigger value="b">التحليلات</TabsTrigger>
              <TabsTrigger value="c">الإعدادات</TabsTrigger>
            </TabsList>
          </Tabs>
          <Input surface="white" placeholder="ابحث عن المكونات..." />
          <Progress value={74}>
            <ProgressLabel>نسبة الإنجاز</ProgressLabel>
            <ProgressValue />
          </Progress>
        </div>
      </DirectionProvider>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <DirectionHeroDemo />,
    code: `import * as React from 'react'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [rtl, setRtl] = React.useState(false)
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        从右到左
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'}>
          <Slider defaultValue={62}>
            <div className="flex items-center justify-between">
              <SliderLabel>音量</SliderLabel>
              <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </DirectionProvider>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'multi-components-rtl',
      title: 'RTL 适配',
      description: '除了 direction，外层元素也要设 dir="rtl"。',
      render: () => <DirectionMultiComponentsDemo />,
      code: `import { DirectionProvider } from '@/components/ui/direction-provider'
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
}`,
    },
    {
      id: 'side-by-side-override',
      title: '方向对比',
      align: 'start',
      render: () => (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          <DirectionProvider direction="ltr">
            <div dir="ltr" className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
              <span className="text-xs font-medium text-glaze-n600">从左到右</span>
              <Slider defaultValue={70}>
                <div className="flex items-center justify-between">
                  <SliderLabel>进度</SliderLabel>
                  <SliderValue>{([value]) => `${value}%`}</SliderValue>
                </div>
                <SliderControl />
              </Slider>
            </div>
          </DirectionProvider>
          <DirectionProvider direction="rtl">
            <div dir="rtl" className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
              <span className="text-xs font-medium text-glaze-n600">从右到左</span>
              <Slider defaultValue={70}>
                <div className="flex items-center justify-between">
                  <SliderLabel>التقدم</SliderLabel>
                  <SliderValue>{([value]) => `${value}%`}</SliderValue>
                </div>
                <SliderControl />
              </Slider>
            </div>
          </DirectionProvider>
        </div>
      ),
      code: `import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <DirectionProvider direction="ltr">
        <Slider dir="ltr" defaultValue={70}>
          <div className="flex items-center justify-between">
            <SliderLabel>进度</SliderLabel>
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
}`,
    },
  ],
}

export default demo
