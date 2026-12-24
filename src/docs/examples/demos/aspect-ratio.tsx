import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Skeleton } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/** Stand-ins for photos: one landscape, one portrait. */
const LAKE_PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#7693FF"/><stop offset="1" stop-color="#FFD9C2"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#F6C7B4"/><stop offset="1" stop-color="#4F6BD8"/></linearGradient></defs><rect width="1200" height="800" fill="url(#s)"/><circle cx="800" cy="390" r="70" fill="#FFF3DC"/><path d="M0 430 210 260 390 400 560 300 790 470 1010 330 1200 450V540H0Z" fill="#6C7FCB"/><path d="M0 500 260 400 520 510 820 440 1200 520V560H0Z" fill="#43539B"/><rect y="545" width="1200" height="255" fill="url(#w)"/><path d="M700 580H900M660 620H940M720 660H880" stroke="#FFF3DC" stroke-width="8" stroke-linecap="round" opacity=".7"/></svg>',
  )

const FOREST_PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#BFE9DF"/><stop offset="1" stop-color="#FFF1C9"/></linearGradient></defs><rect width="800" height="1200" fill="url(#s)"/><circle cx="560" cy="470" r="60" fill="#FFFBEA"/><path d="M0 640 220 470 430 640 620 520 800 650V1200H0Z" fill="#7CC4AE"/><path d="M90 860 190 560 290 860ZM250 900 370 520 490 900ZM470 880 590 570 710 880Z" fill="#3E917B"/><path d="M0 820Q400 720 800 840V1200H0Z" fill="#246B5B"/></svg>',
  )

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <AspectRatio ratio={16 / 9} className="max-w-md">
        <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
      </AspectRatio>
    ),
    code: `import { AspectRatio } from '@/components/ui/aspect-ratio'

export function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md">
      <img src="/photos/lake.jpg" alt="湖边日落" className="size-full rounded-inner object-cover" />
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
                <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
              </AspectRatio>
              <span className="text-xs text-glaze-n600">{label}</span>
            </div>
          ))}
        </div>
      ),
      code: `import { AspectRatio } from '@/components/ui/aspect-ratio'

export function Example() {
  return (
    <div className="grid grid-cols-4 items-end gap-4">
      {[4 / 3, 1, 3 / 4, 9 / 16].map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <img src="/photos/lake.jpg" alt="湖边日落" className="size-full rounded-inner object-cover" />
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
            { name: '湖畔木屋', meta: '2 室 · 可住 4 人', price: '¥680 / 晚', photo: LAKE_PHOTO },
            { name: '林间小院', meta: '3 室 · 可住 6 人', price: '¥920 / 晚', photo: FOREST_PHOTO },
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

const STAYS = [
  { name: '湖畔木屋', price: '¥680 / 晚', photo: '/photos/lake.jpg' },
  { name: '林间小院', price: '¥920 / 晚', photo: '/photos/forest.jpg' },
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
            <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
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
