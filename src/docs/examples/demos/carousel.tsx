import * as React from 'react'
import BellRingIcon from 'kubai-icons-react/icons/bell-ring'
import BicycleIcon from 'kubai-icons-react/icons/bicycle'
import CalendarCheckIcon from 'kubai-icons-react/icons/calendar-check'
import CameraIcon from 'kubai-icons-react/icons/camera'
import CoffeeMachineIcon from 'kubai-icons-react/icons/coffee-machine'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import KeyboardIcon from 'kubai-icons-react/icons/keyboard'
import LampIcon from 'kubai-icons-react/icons/lamp'
import LeafIcon from 'kubai-icons-react/icons/leaf'
import MountainIcon from 'kubai-icons-react/icons/mountain'
import SailboatIcon from 'kubai-icons-react/icons/sailboat'
import TentIcon from 'kubai-icons-react/icons/tent'
import UsersIcon from 'kubai-icons-react/icons/users'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const TRIPS = [
  { name: '莫干山竹海徒步', days: '2 天 1 晚', price: '¥680', tone: 'mint', icon: <MountainIcon /> },
  { name: '舟山海岛露营', days: '3 天 2 晚', price: '¥1,280', tone: 'sky', icon: <TentIcon /> },
  { name: '千岛湖环湖骑行', days: '2 天 1 晚', price: '¥760', tone: 'peach', icon: <BicycleIcon /> },
  { name: '安吉茶园采茶', days: '1 天', price: '¥320', tone: 'lemon', icon: <LeafIcon /> },
  { name: '太湖帆船体验', days: '1 天', price: '¥450', tone: 'aqua', icon: <SailboatIcon /> },
] as const

function CarouselHeroDemo() {
  return (
    <Carousel aria-label="周末线路" opts={{ align: 'start' }} className="max-w-2xl">
      <CarouselContent>
        {TRIPS.map((trip) => (
          <CarouselItem key={trip.name} className="basis-4/5 sm:basis-1/2">
            <Tile tone={trip.tone} className="h-full">
              <FeatureIcon hue={trip.tone}>{trip.icon}</FeatureIcon>
              <div>
                <div className="text-xl font-semibold tracking-tight">{trip.name}</div>
                <div className="mt-1 flex justify-between text-sm text-(--tile-soft)">
                  <span>{trip.days}</span>
                  <span className="font-medium">{trip.price} 起</span>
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

const PRODUCTS = [
  { name: '降噪耳机', price: '¥1,299', icon: <HeadphonesIcon /> },
  { name: '机械键盘', price: '¥599', icon: <KeyboardIcon /> },
  { name: '护眼台灯', price: '¥239', icon: <LampIcon /> },
  { name: '拍立得相机', price: '¥749', icon: <CameraIcon /> },
  { name: '胶囊咖啡机', price: '¥899', icon: <CoffeeMachineIcon /> },
  { name: '双人帐篷', price: '¥469', icon: <TentIcon /> },
]

function CarouselMultipleDemo() {
  return (
    <Carousel aria-label="猜你喜欢" opts={{ align: 'start', slidesToScroll: 'auto' }}>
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

const REVIEWS = [
  { name: '周敏', room: '湖景大床房', text: '推开窗就是湖，早餐的片儿川很地道，下次还住这间。' },
  { name: '陈浩', room: '家庭套房', text: '前台帮忙订了游船，孩子玩得很开心，退房也很快。' },
  { name: '林一', room: '庭院双床房', text: '离地铁站走路五分钟，晚上很安静，枕头可以换。' },
]

function CarouselCount() {
  const { value, count } = useCarousel()
  return (
    <span className="mr-1 text-xs text-glaze-n600">{count > 0 && `${value + 1} / ${count}`}</span>
  )
}

function CarouselHeaderDemo() {
  return (
    <Tile className="min-h-0 w-full max-w-md">
      <Carousel aria-labelledby="reviews-title">
        <div className="flex items-center gap-2">
          <h3 id="reviews-title" className="m-0 flex-1 text-xl font-semibold tracking-tight">
            住客评价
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

const TOUR = [
  { title: '创建日程', text: '在日历上按住拖动，选好起止时间。', icon: <CalendarCheckIcon /> },
  { title: '邀请同事', text: '输入姓名，空闲时间会自动对齐。', icon: <UsersIcon /> },
  { title: '打开提醒', text: '会议开始前 10 分钟收到通知。', icon: <BellRingIcon /> },
]

function CarouselControlledDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === TOUR.length - 1

  return (
    <Tile className="w-full max-w-sm gap-5">
      <Carousel aria-label="新手引导" value={step} onValueChange={setStep}>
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
          上一步
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>{last ? '重新查看' : '下一步'}</Button>
      </div>
    </Tile>
  )
}

const BANNERS = [
  { title: '年货节满 300 减 50', text: '1 月 5 日 – 1 月 12 日', tone: 'ink' },
  { title: '新会员首单包邮', text: '注册后 7 天内有效', tone: 'lilac-dark' },
  { title: '旧机换新最高补 800', text: '手机、平板、笔记本', tone: 'aqua-dark' },
] as const

function CarouselLoopDemo() {
  return (
    <Carousel aria-label="活动" opts={{ loop: true }} className="glaze-on-dark max-w-2xl">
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

const NOTICES = [
  { title: '电梯检修', text: '12 月 26 日 9:00 – 12:00，2 号楼', time: '今天' },
  { title: '停水通知', text: '12 月 27 日 14:00 – 17:00，全小区', time: '昨天' },
  { title: '快递柜搬迁', text: '新位置在南门岗亭旁', time: '12 月 21 日' },
  { title: '元旦值班安排', text: '物业前台 8:00 – 20:00', time: '12 月 20 日' },
]

function CarouselVerticalDemo() {
  return (
    <Carousel
      aria-label="小区公告"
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

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    render: () => <CarouselHeroDemo />,
    code: `import BicycleIcon from 'kubai-icons-react/icons/bicycle'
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
  { name: '莫干山竹海徒步', days: '2 天 1 晚', price: '¥680', tone: 'mint', icon: <MountainIcon /> },
  { name: '舟山海岛露营', days: '3 天 2 晚', price: '¥1,280', tone: 'sky', icon: <TentIcon /> },
  { name: '千岛湖环湖骑行', days: '2 天 1 晚', price: '¥760', tone: 'peach', icon: <BicycleIcon /> },
  { name: '安吉茶园采茶', days: '1 天', price: '¥320', tone: 'lemon', icon: <LeafIcon /> },
  { name: '太湖帆船体验', days: '1 天', price: '¥450', tone: 'aqua', icon: <SailboatIcon /> },
] as const

export function Example() {
  return (
    <Carousel aria-label="周末线路" opts={{ align: 'start' }} className="max-w-2xl">
      <CarouselContent>
        {TRIPS.map((trip) => (
          <CarouselItem key={trip.name} className="basis-4/5 sm:basis-1/2">
            <Tile tone={trip.tone} className="h-full">
              <FeatureIcon hue={trip.tone}>{trip.icon}</FeatureIcon>
              <div>
                <div className="text-xl font-semibold tracking-tight">{trip.name}</div>
                <div className="mt-1 flex justify-between text-sm text-(--tile-soft)">
                  <span>{trip.days}</span>
                  <span className="font-medium">{trip.price} 起</span>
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
}`,
  },
  examples: [
    {
      id: 'multiple',
      title: '一次显示多张',
      description: 'basis-* 决定一屏几张；slidesToScroll 设为 auto 时整屏翻动。',
      surface: 'canvas',
      render: () => <CarouselMultipleDemo />,
      code: `import CameraIcon from 'kubai-icons-react/icons/camera'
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
  { name: '降噪耳机', price: '¥1,299', icon: <HeadphonesIcon /> },
  { name: '机械键盘', price: '¥599', icon: <KeyboardIcon /> },
  { name: '护眼台灯', price: '¥239', icon: <LampIcon /> },
  { name: '拍立得相机', price: '¥749', icon: <CameraIcon /> },
  { name: '胶囊咖啡机', price: '¥899', icon: <CoffeeMachineIcon /> },
  { name: '双人帐篷', price: '¥469', icon: <TentIcon /> },
]

export function Example() {
  return (
    <Carousel aria-label="猜你喜欢" opts={{ align: 'start', slidesToScroll: 'auto' }}>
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
}`,
    },
    {
      id: 'header-controls',
      title: '按钮放在标题旁',
      description: 'useCarousel 读取当前位置和总数。',
      surface: 'canvas',
      render: () => <CarouselHeaderDemo />,
      code: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const REVIEWS = [
  { name: '周敏', room: '湖景大床房', text: '推开窗就是湖，早餐的片儿川很地道，下次还住这间。' },
  { name: '陈浩', room: '家庭套房', text: '前台帮忙订了游船，孩子玩得很开心，退房也很快。' },
  { name: '林一', room: '庭院双床房', text: '离地铁站走路五分钟，晚上很安静，枕头可以换。' },
]

function CarouselCount() {
  const { value, count } = useCarousel()
  return (
    <span className="mr-1 text-xs text-glaze-n600">{count > 0 && \`\${value + 1} / \${count}\`}</span>
  )
}

export function Example() {
  return (
    <Tile className="min-h-0 w-full max-w-md">
      <Carousel aria-labelledby="reviews-title">
        <div className="flex items-center gap-2">
          <h3 id="reviews-title" className="m-0 flex-1 text-xl font-semibold tracking-tight">
            住客评价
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
}`,
    },
    {
      id: 'controlled',
      title: '受控切换',
      surface: 'canvas',
      render: () => <CarouselControlledDemo />,
      code: `import * as React from 'react'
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
  { title: '创建日程', text: '在日历上按住拖动，选好起止时间。', icon: <CalendarCheckIcon /> },
  { title: '邀请同事', text: '输入姓名，空闲时间会自动对齐。', icon: <UsersIcon /> },
  { title: '打开提醒', text: '会议开始前 10 分钟收到通知。', icon: <BellRingIcon /> },
]

export function Example() {
  const [step, setStep] = React.useState(0)
  const last = step === TOUR.length - 1

  return (
    <Tile className="w-full max-w-sm gap-5">
      <Carousel aria-label="新手引导" value={step} onValueChange={setStep}>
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
          上一步
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>{last ? '重新查看' : '下一步'}</Button>
      </div>
    </Tile>
  )
}`,
    },
    {
      id: 'loop',
      title: '首尾循环',
      surface: 'canvas',
      render: () => <CarouselLoopDemo />,
      code: `import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const BANNERS = [
  { title: '年货节满 300 减 50', text: '1 月 5 日 – 1 月 12 日', tone: 'ink' },
  { title: '新会员首单包邮', text: '注册后 7 天内有效', tone: 'lilac-dark' },
  { title: '旧机换新最高补 800', text: '手机、平板、笔记本', tone: 'aqua-dark' },
] as const

export function Example() {
  return (
    <Carousel aria-label="活动" opts={{ loop: true }} className="glaze-on-dark max-w-2xl">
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
}`,
    },
    {
      id: 'vertical',
      title: '纵向',
      description: 'CarouselContent 需要固定高度。',
      surface: 'canvas',
      render: () => <CarouselVerticalDemo />,
      code: `import {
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
  { title: '电梯检修', text: '12 月 26 日 9:00 – 12:00，2 号楼', time: '今天' },
  { title: '停水通知', text: '12 月 27 日 14:00 – 17:00，全小区', time: '昨天' },
  { title: '快递柜搬迁', text: '新位置在南门岗亭旁', time: '12 月 21 日' },
  { title: '元旦值班安排', text: '物业前台 8:00 – 20:00', time: '12 月 20 日' },
]

export function Example() {
  return (
    <Carousel
      aria-label="小区公告"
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
}`,
    },
  ],
}

export default demo
