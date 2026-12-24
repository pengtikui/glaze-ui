import { BellIcon } from '@phosphor-icons/react'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const TEAM_AVATARS: { label: string; hue: Hue }[] = [
  { label: '林', hue: 'accent' },
  { label: '周', hue: 'sky' },
  { label: '陈', hue: 'mint' },
  { label: '顾', hue: 'accent' },
  { label: '许', hue: 'sky' },
  { label: '沈', hue: 'mint' },
]

const AVATAR_SAMPLE_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7693FF"/><stop offset="100%" stop-color="#3FC6D0"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="31" r="14" fill="#fff" fill-opacity="0.92"/><path d="M16 74c3-14 13-22 24-22s21 8 24 22" fill="#fff" fill-opacity="0.92"/></svg>',
  )

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2.5">
          <Avatar size="sm">
            <AvatarFallback>林</AvatarFallback>
          </Avatar>
          <Avatar hue="sky" size="md">
            <AvatarFallback>周</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>陈</AvatarFallback>
          </Avatar>
        </div>
        <AvatarGroup>
          {TEAM_AVATARS.slice(0, 4).map((m) => (
            <Avatar key={m.label} hue={m.hue} size="sm">
              <AvatarFallback>{m.label}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount size="sm">+{TEAM_AVATARS.length - 4}</AvatarGroupCount>
        </AvatarGroup>
      </div>
    ),
    code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="sky">
        <AvatarImage src="/avatars/zhou.png" alt="周然" />
        <AvatarFallback>周</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
        <Avatar hue="sky" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
        <Avatar hue="mint" size="sm"><AvatarFallback>陈</AvatarFallback></Avatar>
        <Avatar size="sm"><AvatarFallback>顾</AvatarFallback></Avatar>
        <AvatarGroupCount size="sm">+1</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'sizes-and-status',
      title: '尺寸与状态',
      description: 'size 可选 xs、sm、md、lg。',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-5">
          <Avatar hue="sky" size="xs">
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <Avatar hue="mint" size="sm">
            <AvatarFallback>B</AvatarFallback>
          </Avatar>
          <div className="relative inline-flex">
            <Avatar size="md" className="ring-2 ring-glaze-n0">
              <AvatarFallback>陈</AvatarFallback>
            </Avatar>
            <span className="absolute -right-0.5 -bottom-0.5 flex rounded-full bg-glaze-n0 p-0.5">
              <StatusDot status="normal" mode="ripple" size="sm" />
            </span>
          </div>
          <div className="relative inline-flex">
            <Avatar hue="mint" size="lg" className="ring-2 ring-glaze-n0">
              <AvatarFallback>陆</AvatarFallback>
            </Avatar>
            <span className="absolute right-0 bottom-0 flex rounded-full bg-glaze-n0 p-0.5">
              <StatusDot status="warning" size="md" />
            </span>
          </div>
        </div>
      ),
      code: `import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="relative inline-flex">
      <Avatar size="md" className="ring-2 ring-glaze-n0">
        <AvatarFallback>陈</AvatarFallback>
      </Avatar>
      <span className="absolute -right-0.5 -bottom-0.5 flex rounded-full bg-glaze-n0 p-0.5">
        <StatusDot status="normal" mode="ripple" size="sm" />
      </span>
    </div>
  )
}`,
    },
    {
      id: 'group-overflow',
      title: '超出折叠',
      description: '描边默认跟随所在卡片底色，其它背景上用 *:ring-… 改成背景色。',
      surface: 'canvas',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <AvatarGroup className="*:ring-glaze-canvas">
            {TEAM_AVATARS.slice(0, 3).map((m) => (
              <Avatar key={m.label} hue={m.hue}>
                <AvatarFallback>{m.label}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+{TEAM_AVATARS.length - 3}</AvatarGroupCount>
          </AvatarGroup>
          <div className="flex items-center gap-2 text-sm font-medium text-glaze-n700">
            <BellIcon size={15} />
            <span>{TEAM_AVATARS.length} 人正在查看</span>
          </div>
        </div>
      ),
      code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/components/ui/avatar'
import type { Hue } from '@/lib/tokens'

const viewers: { name: string; hue: Hue }[] = [
  { name: '林', hue: 'accent' },
  { name: '周', hue: 'sky' },
  { name: '陈', hue: 'mint' },
  { name: '顾', hue: 'accent' },
  { name: '许', hue: 'sky' },
  { name: '沈', hue: 'mint' },
]

export function Example() {
  return (
    <AvatarGroup className="*:ring-glaze-canvas">
      {viewers.slice(0, 3).map((v) => (
        <Avatar key={v.name} hue={v.hue}>
          <AvatarFallback>{v.name}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+{viewers.length - 3}</AvatarGroupCount>
    </AvatarGroup>
  )
}`,
    },
    {
      id: 'image-and-tile',
      title: '图片加载、失败兜底与卡片适配',
      description: 'AvatarImage 加载失败时自动显示 AvatarFallback；放在柔彩卡片内 AvatarGroup 自动继承卡片底色描边。',
      surface: 'canvas',
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Avatar hue="sky" size="lg">
              <AvatarImage src={AVATAR_SAMPLE_DATA_URI} alt="林致远" />
              <AvatarFallback>林</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarImage src="/invalid-avatar-path.png" alt="加载失败兜底" />
              <AvatarFallback>陈</AvatarFallback>
            </Avatar>
          </div>
          <Tile tone="accent" className="min-h-0 flex-row items-center gap-3 px-4 py-3">
            <AvatarGroup>
              <Avatar size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <Avatar hue="sky" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
              <Avatar hue="mint" size="sm"><AvatarFallback>顾</AvatarFallback></Avatar>
              <AvatarGroupCount size="sm">+5</AvatarGroupCount>
            </AvatarGroup>
            <span className="text-xs font-medium">协作中</span>
          </Tile>
        </div>
      ),
      code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="sky" size="lg">
        <AvatarImage src="/avatars/lin.png" alt="林致远" />
        <AvatarFallback>林</AvatarFallback>
      </Avatar>
      <Tile tone="accent" className="flex-row items-center gap-3 px-4 py-3">
        <AvatarGroup>
          <Avatar size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
          <Avatar hue="sky" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
          <AvatarGroupCount size="sm">+5</AvatarGroupCount>
        </AvatarGroup>
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
