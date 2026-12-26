import * as React from 'react'
import { ArrowRightIcon, CaretDownIcon, PlusIcon } from '@phosphor-icons/react'
import { Button, ButtonGroup } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { ALL_HUES } from './shared-inputs'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ButtonLoadingDemo() {
  const [loading, setLoading] = React.useState(false)
  const trigger = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1200)
  }
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button loading={loading} onClick={trigger}>
        部署
      </Button>
      <Button variant="secondary" disabled>
        回滚
      </Button>
      <Button
        variant="soft"
        render={<a href="#examples" className="no-underline" />}
        nativeButton={false}
      >
        <span>查看文档</span>
        <ArrowRightIcon className="rtl:-scale-x-100" size={15} weight="bold" />
      </Button>
    </div>
  )
}

function ButtonGroupDemo() {
  const [action, setAction] = React.useState('立即发布')
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button>{action}</Button>
        <Menu>
          <MenuTrigger
            render={
              <Button size="icon" aria-label="更多发布方式">
                <CaretDownIcon size={15} weight="bold" />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem onClick={() => setAction('立即发布')}>立即发布</MenuItem>
            <MenuItem onClick={() => setAction('灰度 10%')}>灰度 10%</MenuItem>
            <MenuItem onClick={() => setAction('定时 02:00')}>定时 02:00</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary" size="sm">日</Button>
        <Button variant="secondary" size="sm">周</Button>
        <Button variant="secondary" size="sm">月</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">置顶</Button>
        <Button variant="secondary" size="sm">归档</Button>
      </ButtonGroup>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="primary">保存</Button>
        <Button variant="secondary">取消</Button>
        <Button variant="soft">预览</Button>
        <Button variant="soft" hue="mint">通过</Button>
        <Button variant="danger">删除</Button>
        <Button variant="ghost">跳过</Button>
        <Button variant="primary" size="icon" aria-label="新增"><PlusIcon size={18} weight="bold" /></Button>
      </div>
    ),
    code: `import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button variant="primary">保存</Button>
      <Button variant="secondary">取消</Button>
      <Button variant="soft">预览</Button>
      <Button variant="danger">删除</Button>
      <Button variant="ghost">跳过</Button>
      <Button variant="primary" size="icon" aria-label="新增"><PlusIcon size={18} weight="bold" /></Button>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'sizes',
      title: '尺寸',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">小号</Button>
          <Button size="md">默认</Button>
          <Button size="lg">大号</Button>
          <Button size="icon" aria-label="添加"><PlusIcon size={18} weight="bold" /></Button>
        </div>
      ),
      code: `import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">小号</Button>
      <Button size="md">默认</Button>
      <Button size="lg">大号</Button>
      <Button size="icon" aria-label="添加"><PlusIcon size={18} /></Button>
    </div>
  )
}`,
    },
    {
      id: 'soft-hues',
      title: '颜色',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {ALL_HUES.map((hue) => (
            <Button key={hue} variant="soft" hue={hue} size="sm">
              {hue}
            </Button>
          ))}
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="soft" hue="accent">accent</Button>
      <Button variant="soft" hue="sky">sky</Button>
      <Button variant="soft" hue="mint">mint</Button>
      <Button variant="soft" hue="peach">peach</Button>
    </div>
  )
}`,
    },
    {
      id: 'dark-variants',
      title: '深色背景',
      description: '深色卡片上用 variant="dark-surface"，珊瑚色卡片上用 "dark-on-coral"。',
      surface: 'dark',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="dark-surface">查看详情</Button>
          <Button variant="dark-surface" size="icon" aria-label="新增">
            <PlusIcon size={18} weight="bold" />
          </Button>
          <Button variant="dark-on-coral">处理</Button>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="dark-surface">查看详情</Button>
      <Button variant="dark-on-coral">处理</Button>
    </div>
  )
}`,
    },
    {
      id: 'states-and-render',
      title: '加载与链接',
      description: 'loading 期间宽度不变、焦点保留，重复点击无效；render={<a />} 把按钮渲染成链接。',
      minHeight: 150,
      render: () => <ButtonLoadingDemo />,
      code: `import * as React from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  const [loading, setLoading] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button loading={loading} onClick={() => setLoading(true)}>
        部署
      </Button>
      <Button variant="soft" render={<a href="#examples" />} nativeButton={false}>
        <span>查看文档</span>
        <ArrowRightIcon className="rtl:-scale-x-100" size={15} />
      </Button>
    </div>
  )
}`,
    },
    {
      id: 'button-group',
      title: '按钮组与下拉组合',
      description: 'ButtonGroup 拼接相邻按钮，搭配 MenuTrigger 构成主按钮加下拉菜单。',
      minHeight: 160,
      render: () => <ButtonGroupDemo />,
      code: `import { CaretDownIcon } from '@phosphor-icons/react'
import { Button, ButtonGroup } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button>立即发布</Button>
        <Menu>
          <MenuTrigger
            render={
              <Button size="icon" aria-label="更多发布方式">
                <CaretDownIcon size={15} weight="bold" />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem>立即发布</MenuItem>
            <MenuItem>灰度 10%</MenuItem>
            <MenuItem>定时 02:00</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary" size="sm">日</Button>
        <Button variant="secondary" size="sm">周</Button>
        <Button variant="secondary" size="sm">月</Button>
      </ButtonGroup>
    </div>
  )
}`,
    },
    {
      id: 'vertical-group-and-press',
      title: '纵向按钮组与禁用按压缩放',
      description: 'ButtonGroup 的 orientation="vertical" 纵向拼合按钮；pressScale={false} 关闭按压缩放。',
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <ButtonGroup orientation="vertical">
            <Button variant="secondary" size="sm">放大</Button>
            <Button variant="secondary" size="sm">重置</Button>
            <Button variant="secondary" size="sm">缩小</Button>
          </ButtonGroup>
          <Button variant="soft" pressScale={false}>
            无按压缩放
          </Button>
        </div>
      ),
      code: `import { Button, ButtonGroup } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">放大</Button>
        <Button variant="secondary" size="sm">重置</Button>
        <Button variant="secondary" size="sm">缩小</Button>
      </ButtonGroup>
      <Button variant="soft" pressScale={false}>
        无按压缩放
      </Button>
    </div>
  )
}`,
    },
  ],
}

export default demo
