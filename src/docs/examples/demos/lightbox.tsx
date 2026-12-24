import * as React from 'react'
import { DownloadSimpleIcon, ImagesIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxActions, LightboxTrigger } from '@/components/ui/lightbox'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const PHOTOS = [
  { src: '/photos/sunrise.svg', alt: '群山日出', caption: '莫干山顶，清晨 5:40', width: 2400, height: 1600 },
  { src: '/photos/lake.svg', alt: '湖上帆船', caption: '太湖帆船，风力 3 级', width: 2400, height: 1600 },
  { src: '/photos/forest.svg', alt: '松林', caption: '下山路上的松林', width: 1600, height: 2400 },
  { src: '/photos/camp.svg', alt: '星空下的帐篷', caption: '第一晚的营地', width: 2400, height: 1600 },
  { src: '/photos/coast.svg', alt: '海边灯塔', caption: '东极岛灯塔', width: 2400, height: 1600 },
  { src: '/photos/dunes.svg', alt: '沙丘', caption: '返程经过的沙丘', width: 3000, height: 1300 },
]

/* ============================================================================
 * 1. Hero — 相册
 * ========================================================================== */
function LightboxHeroDemo() {
  return (
    <Lightbox>
      <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
        {PHOTOS.map((photo) => (
          <LightboxTrigger
            key={photo.src}
            href={photo.src}
            caption={photo.caption}
            data-width={photo.width}
            data-height={photo.height}
          >
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
    </Lightbox>
  )
}

/* ============================================================================
 * 2. 按钮打开
 * ========================================================================== */
function LightboxControlledDemo() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} loop>
      <div className="flex w-full max-w-md flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {PHOTOS.slice(0, 3).map((photo) => (
            <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
              <img src={photo.src} alt={photo.alt} className="aspect-square w-full object-cover" />
            </LightboxTrigger>
          ))}
        </div>
        <Button
          variant="secondary"
          className="self-start"
          onClick={() => {
            setValue(0)
            setOpen(true)
          }}
        >
          <ImagesIcon size={16} weight="bold" />
          从头看
        </Button>
      </div>
    </Lightbox>
  )
}

/* ============================================================================
 * 3. 下载原图
 * ========================================================================== */
function LightboxActionsDemo() {
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox value={value} onValueChange={setValue}>
      <div className="grid w-full max-w-md grid-cols-2 gap-3">
        {PHOTOS.slice(3, 5).map((photo) => (
          <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
      <LightboxActions>
        <Button
          variant="dark-surface"
          size="icon"
          aria-label="下载原图"
          nativeButton={false}
          render={<a href={PHOTOS[3 + value].src} download />}
        >
          <DownloadSimpleIcon size={18} weight="bold" />
        </Button>
      </LightboxActions>
    </Lightbox>
  )
}

const PHOTOS_CODE = `const photos = [
  { src: '/photos/sunrise.svg', alt: '群山日出', caption: '莫干山顶，清晨 5:40', width: 2400, height: 1600 },
  { src: '/photos/lake.svg', alt: '湖上帆船', caption: '太湖帆船，风力 3 级', width: 2400, height: 1600 },
  { src: '/photos/forest.svg', alt: '松林', caption: '下山路上的松林', width: 1600, height: 2400 },
]`

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 420,
    render: () => <LightboxHeroDemo />,
    code: `import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

${PHOTOS_CODE}

export function Example() {
  return (
    <Lightbox>
      <div className="grid grid-cols-3 gap-3">
        {photos.map((photo) => (
          <LightboxTrigger
            key={photo.src}
            href={photo.src}
            caption={photo.caption}
            data-width={photo.width}
            data-height={photo.height}
          >
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
    </Lightbox>
  )
}`,
  },
  examples: [
    {
      id: 'controlled',
      title: '按钮打开与循环',
      description: 'open 控制开关，value 是当前第几张，从 0 开始。',
      minHeight: 260,
      render: () => <LightboxControlledDemo />,
      code: `import * as React from 'react'
import { ImagesIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

${PHOTOS_CODE}

export function Example() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} loop>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {photos.map((photo) => (
            <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
              <img src={photo.src} alt={photo.alt} className="aspect-square w-full object-cover" />
            </LightboxTrigger>
          ))}
        </div>
        <Button
          variant="secondary"
          className="self-start"
          onClick={() => {
            setValue(0)
            setOpen(true)
          }}
        >
          <ImagesIcon size={16} weight="bold" />
          从头看
        </Button>
      </div>
    </Lightbox>
  )
}`,
    },
    {
      id: 'actions',
      title: '下载原图',
      description: '放进 LightboxActions 的按钮显示在关闭按钮旁边。',
      minHeight: 240,
      render: () => <LightboxActionsDemo />,
      code: `import * as React from 'react'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxActions, LightboxTrigger } from '@/components/ui/lightbox'

const photos = [
  { src: '/photos/camp.svg', alt: '星空下的帐篷', caption: '第一晚的营地' },
  { src: '/photos/coast.svg', alt: '海边灯塔', caption: '东极岛灯塔' },
]

export function Example() {
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox value={value} onValueChange={setValue}>
      <div className="grid grid-cols-2 gap-3">
        {photos.map((photo) => (
          <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
      <LightboxActions>
        <Button
          variant="dark-surface"
          size="icon"
          aria-label="下载原图"
          nativeButton={false}
          render={<a href={photos[value]?.src} download />}
        >
          <DownloadSimpleIcon size={18} weight="bold" />
        </Button>
      </LightboxActions>
    </Lightbox>
  )
}`,
    },
    {
      id: 'text-link',
      title: '文字链接',
      minHeight: 160,
      render: () => (
        <Lightbox>
          <p className="m-0 text-sm text-glaze-n700">
            包裹已放在前台，
            <LightboxTrigger
              href="/photos/coast.svg"
              caption="12 月 23 日 15:20 签收"
              className="inline cursor-pointer rounded-thumb font-medium text-glaze-accent-700 underline underline-offset-4"
            >
              查看签收照片
            </LightboxTrigger>
          </p>
        </Lightbox>
      ),
      code: `import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

export function Example() {
  return (
    <Lightbox>
      <p className="text-sm text-glaze-n700">
        包裹已放在前台，
        <LightboxTrigger
          href="/photos/coast.svg"
          caption="12 月 23 日 15:20 签收"
          className="inline cursor-pointer rounded-thumb font-medium text-glaze-accent-700 underline underline-offset-4"
        >
          查看签收照片
        </LightboxTrigger>
      </p>
    </Lightbox>
  )
}`,
    },
  ],
}

export default demo
