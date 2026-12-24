import * as React from 'react'
import {
  BookmarkSimpleIcon,
  LockIcon,
  LockOpenIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
  TextBIcon,
  TextItalicIcon,
} from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ToggleHeroDemo() {
  const [pressed, setPressed] = React.useState(true)
  return (
    <div className="flex items-center gap-2.5">
      <Toggle pressed={pressed} onPressedChange={setPressed} aria-label="加粗">
        <TextBIcon size={16} weight="bold" />
        <span>加粗</span>
      </Toggle>
      <Toggle aria-label="斜体">
        <TextItalicIcon size={16} weight="bold" />
        <span>斜体</span>
      </Toggle>
    </div>
  )
}

function ToggleControlledDemo() {
  const [saved, setSaved] = React.useState(false)
  const [muted, setMuted] = React.useState(true)
  const [locked, setLocked] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle pressed={saved} onPressedChange={setSaved} aria-label="收藏">
        <BookmarkSimpleIcon size={16} weight={saved ? 'fill' : 'regular'} />
        <span>{saved ? '已收藏' : '收藏'}</span>
      </Toggle>
      <Toggle pressed={muted} onPressedChange={setMuted} aria-label="静音">
        {muted ? <SpeakerSlashIcon size={16} weight="bold" /> : <SpeakerHighIcon size={16} weight="bold" />}
        <span>{muted ? '已静音' : '声音开启'}</span>
      </Toggle>
      <Toggle size="sm" pressed={locked} onPressedChange={setLocked} aria-label="锁定">
        {locked ? <LockIcon size={14} weight="bold" /> : <LockOpenIcon size={14} weight="bold" />}
        <span>{locked ? '已锁定' : '未锁定'}</span>
      </Toggle>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ToggleHeroDemo />,
    code: `import { TextBIcon, TextItalicIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <Toggle defaultPressed aria-label="加粗"><TextBIcon size={16} weight="bold" /><span>加粗</span></Toggle>
      <Toggle aria-label="斜体"><TextItalicIcon size={16} weight="bold" /><span>斜体</span></Toggle>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'controlled-states',
      title: '受控模式',
      minHeight: 150,
      render: () => <ToggleControlledDemo />,
      code: `import * as React from 'react'
import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  const [saved, setSaved] = React.useState(false)
  return (
    <Toggle pressed={saved} onPressedChange={setSaved} aria-label="收藏">
      <BookmarkSimpleIcon size={16} weight={saved ? 'fill' : 'regular'} />
      <span>{saved ? '已收藏' : '收藏'}</span>
    </Toggle>
  )
}`,
    },
    {
      id: 'disabled',
      title: '禁用状态',
      minHeight: 140,
      render: () => (
        <div className="flex items-center gap-3">
          <Toggle disabled aria-label="加粗">
            <TextBIcon size={16} weight="bold" />
            <span>加粗</span>
          </Toggle>
          <Toggle disabled defaultPressed aria-label="锁定">
            <LockIcon size={16} weight="bold" />
            <span>已锁定</span>
          </Toggle>
        </div>
      ),
      code: `import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex gap-3">
      <Toggle disabled>加粗</Toggle>
      <Toggle disabled defaultPressed>已锁定</Toggle>
    </div>
  )
}`,
    },
    {
      id: 'sizes-and-press',
      title: '尺寸、纯图标与按压缩放',
      description: 'size 支持 sm 和 md；pressScale={false} 关闭按压缩放。',
      minHeight: 140,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <Toggle size="sm" defaultPressed aria-label="小尺寸">
            <BookmarkSimpleIcon size={14} weight="bold" />
            <span>小尺寸</span>
          </Toggle>
          <Toggle size="md" aria-label="默认尺寸">
            <BookmarkSimpleIcon size={16} weight="bold" />
            <span>默认尺寸</span>
          </Toggle>
          <Toggle size="sm" pressScale={false} aria-label="静音" className="w-9 px-0">
            <SpeakerSlashIcon size={15} weight="bold" />
          </Toggle>
        </div>
      ),
      code: `import { BookmarkSimpleIcon, SpeakerSlashIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Toggle size="sm" defaultPressed><BookmarkSimpleIcon size={14} /><span>小尺寸</span></Toggle>
      <Toggle size="md"><BookmarkSimpleIcon size={16} /><span>默认尺寸</span></Toggle>
      <Toggle size="sm" pressScale={false} aria-label="静音" className="w-9 px-0">
        <SpeakerSlashIcon size={15} />
      </Toggle>
    </div>
  )
}`,
    },
  ],
}

export default demo
