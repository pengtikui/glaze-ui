import * as React from 'react'
import { SlidersHorizontalIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { SIDE_LABEL } from './shared-overlays'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PopoverQuickTuneDemo() {
  const [rate, setRate] = React.useState(60)
  const [auto, setAuto] = React.useState(true)
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="soft">
            <SlidersHorizontalIcon size={16} weight="bold" />
            <span>采样率 {rate}%</span>
          </Button>
        }
      />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>链路采样</PopoverTitle>
          <PopoverDescription>修改立即生效</PopoverDescription>
        </PopoverHeader>
        <div className="flex w-64 flex-col gap-4 pt-2">
          <Slider value={rate} onValueChange={(v) => setRate(Number(v))}>
            <div className="flex items-center justify-between">
              <SliderLabel>采样比例</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
          <label className="flex cursor-pointer items-center justify-between text-sm font-medium">
            <span>异常请求全量采样</span>
            <Switch size="sm" checked={auto} onCheckedChange={setAuto} />
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Popover>
        <PopoverTrigger render={<Button variant="secondary">筛选条件</Button>} />
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>按区域筛选</PopoverTitle>
          </PopoverHeader>
          <div className="flex flex-col gap-2 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
              <Checkbox defaultChecked />
              华东集群
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
              <Checkbox defaultChecked />
              亚太边缘
            </label>
          </div>
        </PopoverContent>
      </Popover>
    ),
    code: `import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">筛选条件</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>按区域筛选</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-2 pt-2">
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox defaultChecked />
            华东集群
          </label>
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox defaultChecked />
            亚太边缘
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
  },
  examples: [
    {
      id: 'quick-controls',
      title: '参数微调',
      minHeight: 160,
      render: () => <PopoverQuickTuneDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [rate, setRate] = React.useState(60)
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="soft">采样率 {rate}%</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>链路采样</PopoverTitle>
          <PopoverDescription>修改立即生效</PopoverDescription>
        </PopoverHeader>
        <div className="w-60 pt-2">
          <Slider value={rate} onValueChange={(v) => setRate(Number(v))}>
            <div className="flex items-center justify-between">
              <SliderLabel>采样比例</SliderLabel>
              <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
    },
    {
      id: 'placements',
      title: '弹出方向',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <Popover key={side}>
              <PopoverTrigger render={<Button size="sm" variant="secondary">{SIDE_LABEL[side]}</Button>} />
              <PopoverContent side={side}>
                <PopoverHeader>
                  <PopoverTitle>{SIDE_LABEL[side]}</PopoverTitle>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger render={<Button size="sm">上方</Button>} />
        <PopoverContent side="top">
          <PopoverHeader>
            <PopoverTitle>上方</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">右侧</Button>} />
        <PopoverContent side="right">
          <PopoverHeader>
            <PopoverTitle>右侧</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">下方</Button>} />
        <PopoverContent side="bottom">
          <PopoverHeader>
            <PopoverTitle>下方</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">左侧</Button>} />
        <PopoverContent side="left">
          <PopoverHeader>
            <PopoverTitle>左侧</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  )
}`,
    },
    {
      id: 'with-close-and-align',
      title: '内置关闭按钮与对齐方式',
      description: 'PopoverClose 组合按钮关闭浮层；align 与 sideOffset 控制对齐与间距。',
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <Popover>
            <PopoverTrigger render={<Button variant="secondary">编辑标签</Button>} />
            <PopoverContent align="start" sideOffset={12} className="w-72">
              <PopoverHeader>
                <PopoverTitle>新增集群标签</PopoverTitle>
                <PopoverDescription>用于区分计费和告警路由</PopoverDescription>
              </PopoverHeader>
              <Input placeholder="team=payments" />
              <div className="flex justify-end gap-2">
                <PopoverClose render={<Button size="sm" variant="secondary">取消</Button>} />
                <PopoverClose render={<Button size="sm" variant="primary">保存</Button>} />
              </div>
            </PopoverContent>
          </Popover>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">编辑标签</Button>} />
      <PopoverContent align="start" sideOffset={12} className="w-72">
        <PopoverHeader>
          <PopoverTitle>新增集群标签</PopoverTitle>
          <PopoverDescription>用于区分计费和告警路由</PopoverDescription>
        </PopoverHeader>
        <Input placeholder="team=payments" />
        <div className="flex justify-end gap-2">
          <PopoverClose render={<Button size="sm" variant="secondary">取消</Button>} />
          <PopoverClose render={<Button size="sm" variant="primary">保存</Button>} />
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
    },
  ],
}

export default demo
