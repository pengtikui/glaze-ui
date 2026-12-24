import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Skeleton } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <AspectRatio ratio={16 / 9} className="max-w-md">
        <img src={SCENES.sunset} alt="湖边日落" className="size-full rounded-inner object-cover" />
      </AspectRatio>
    ),
    code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md">
      <img src={SCENES.sunset} alt="湖边日落" className="size-full rounded-inner object-cover" />
    </AspectRatio>
  )
}`,
  },
  examples: [
    {
      id: 'ratios',
      title: '常用比例',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-2 items-end gap-4 sm:grid-cols-4">
          {[
            { label: '4 / 3', ratio: 4 / 3 },
            { label: '1 / 1', ratio: 1 },
            { label: '3 / 4', ratio: 3 / 4 },
            { label: '9 / 16', ratio: 9 / 16 },
          ].map(({ label, ratio }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <AspectRatio ratio={ratio}>
                <img src={SCENES.sunset} alt="湖边日落" className="size-full rounded-inner object-cover" />
              </AspectRatio>
              <span className="text-xs text-glaze-n600">{label}</span>
            </div>
          ))}
        </div>
      ),
      code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <div className="grid grid-cols-4 items-end gap-4">
      {[4 / 3, 1, 3 / 4, 9 / 16].map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <img src={SCENES.sunset} alt="湖边日落" className="size-full rounded-inner object-cover" />
        </AspectRatio>
      ))}
    </div>
  )
}`,
    },
    {
      id: 'card-cover',
      title: '卡片封面',
      description: '两张原图一横一竖，封面高度相同。',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { name: '湖畔木屋', meta: '2 室 · 可住 4 人', price: '¥680 / 晚', photo: SCENES.lakeside },
            { name: '林间小院', meta: '3 室 · 可住 6 人', price: '¥920 / 晚', photo: SCENES.cabin },
          ].map((stay) => (
            <Tile key={stay.name} tone="white" className="gap-3 p-3">
              <AspectRatio ratio={4 / 3}>
                <img src={stay.photo} alt={stay.name} className="size-full rounded-inner object-cover" />
              </AspectRatio>
              <div className="flex items-end justify-between gap-3 px-1 pb-1">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{stay.name}</div>
                  <div className="truncate text-xs text-glaze-n600">{stay.meta}</div>
                </div>
                <span className="shrink-0 text-sm font-medium">{stay.price}</span>
              </div>
            </Tile>
          ))}
        </div>
      ),
      code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'

const STAYS = [
  { name: '湖畔木屋', price: '¥680 / 晚', photo: SCENES.lakeside },
  { name: '林间小院', price: '¥920 / 晚', photo: SCENES.cabin },
]

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {STAYS.map((stay) => (
        <Tile key={stay.name} tone="white" className="gap-3 p-3">
          <AspectRatio ratio={4 / 3}>
            <img src={stay.photo} alt={stay.name} className="size-full rounded-inner object-cover" />
          </AspectRatio>
          <div className="flex justify-between px-1 pb-1 text-sm">
            <span className="font-semibold">{stay.name}</span>
            <span className="font-medium">{stay.price}</span>
          </div>
        </Tile>
      ))}
    </div>
  )
}`,
    },
    {
      id: 'loading',
      title: '加载占位',
      description: '图片加载前放 Skeleton，加载后高度不变。',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <AspectRatio ratio={16 / 9}>
            <Skeleton shape="box" className="size-full" />
          </AspectRatio>
          <AspectRatio ratio={16 / 9}>
            <img src={SCENES.sunset} alt="湖边日落" className="size-full rounded-inner object-cover" />
          </AspectRatio>
        </div>
      ),
      code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Skeleton } from '@/components/ui/skeleton'

export function Cover({ src, alt }: { src?: string; alt: string }) {
  return (
    <AspectRatio ratio={16 / 9}>
      {src ? (
        <img src={src} alt={alt} className="size-full rounded-inner object-cover" />
      ) : (
        <Skeleton shape="box" className="size-full" />
      )}
    </AspectRatio>
  )
}`,
    },
  ],
}

export default demo
