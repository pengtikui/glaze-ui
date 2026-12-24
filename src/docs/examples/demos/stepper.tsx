import * as React from 'react'
import { CodeIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function StepperInteractiveDemo() {
  const [step, setStep] = React.useState(1)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Stepper value={step} orientation="vertical">
        <StepperItem value={0}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>选择区域</StepperTitle>
            <StepperSummary>华东 · 上海（cn-shanghai）</StepperSummary>
          </StepperContent>
        </StepperItem>
        <StepperItem value={1}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>配置规格</StepperTitle>
            <StepperDescription>选择节点数量与内存配额</StepperDescription>
            <StepperSummary>4 节点 · 16 GB</StepperSummary>
          </StepperContent>
        </StepperItem>
        <StepperItem value={2}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>确认创建</StepperTitle>
            <StepperDescription>核对费用并启动集群</StepperDescription>
          </StepperContent>
        </StepperItem>
      </Stepper>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" disabled={step <= 0} onClick={() => setStep((s) => s - 1)}>
          上一步
        </Button>
        <Button size="sm" disabled={step >= 3} onClick={() => setStep((s) => s + 1)}>
          {step >= 2 ? '完成' : '下一步'}
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <StepperInteractiveDemo />,
    code: `import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="vertical">
      <StepperItem value={0}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>选择区域</StepperTitle>
          <StepperSummary>华东 · 上海</StepperSummary>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>配置规格</StepperTitle>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
  },
  examples: [
    {
      id: 'horizontal',
      title: '横向步骤条',
      align: 'start',
      render: () => (
        <Stepper value={1} orientation="horizontal">
          <StepperItem value={0}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>上传数据</StepperTitle>
              <StepperDescription>导入 CSV 文件</StepperDescription>
            </StepperContent>
          </StepperItem>
          <StepperItem value={1}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>字段映射</StepperTitle>
              <StepperDescription>匹配目标列</StepperDescription>
            </StepperContent>
          </StepperItem>
          <StepperItem value={2}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>校验导入</StepperTitle>
              <StepperDescription>确认入库</StepperDescription>
            </StepperContent>
          </StepperItem>
        </Stepper>
      ),
      code: `import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal">
      <StepperItem value={0}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>上传数据</StepperTitle>
          <StepperDescription>导入 CSV 文件</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>字段映射</StepperTitle>
          <StepperDescription>匹配目标列</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>校验导入</StepperTitle>
          <StepperDescription>确认入库</StepperDescription>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
    },
    {
      id: 'hue-and-custom-indicator',
      title: '色系、自定义图标与卡片适配',
      description: '传 hue 指定步骤条强调色，StepperIndicator 支持自定义图标子元素。',
      surface: 'canvas',
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-4">
          <Tile tone="white" className="min-h-0 p-5">
            <Stepper value={1} orientation="horizontal" hue="mint">
              <StepperItem value={0}>
                <StepperIndicator><CodeIcon size={14} weight="bold" /></StepperIndicator>
                <StepperSeparator />
                <StepperContent>
                  <StepperTitle>构建镜像</StepperTitle>
                </StepperContent>
              </StepperItem>
              <StepperItem value={1}>
                <StepperIndicator><ShieldCheckIcon size={14} weight="bold" /></StepperIndicator>
                <StepperSeparator />
                <StepperContent>
                  <StepperTitle>安全检查</StepperTitle>
                </StepperContent>
              </StepperItem>
              <StepperItem value={2}>
                <StepperIndicator><PulseIcon size={14} weight="bold" /></StepperIndicator>
                <StepperSeparator />
                <StepperContent>
                  <StepperTitle>上线观测</StepperTitle>
                </StepperContent>
              </StepperItem>
            </Stepper>
          </Tile>
          <Tile tone="accent" className="min-h-0 p-5">
            <Stepper value={2} orientation="horizontal">
              <StepperItem value={0}>
                <StepperIndicator />
                <StepperSeparator />
                <StepperContent><StepperTitle>提交工单</StepperTitle></StepperContent>
              </StepperItem>
              <StepperItem value={1}>
                <StepperIndicator />
                <StepperSeparator />
                <StepperContent><StepperTitle>主管审批</StepperTitle></StepperContent>
              </StepperItem>
              <StepperItem value={2}>
                <StepperIndicator />
                <StepperSeparator />
                <StepperContent><StepperTitle>已发放权限</StepperTitle></StepperContent>
              </StepperItem>
            </Stepper>
          </Tile>
        </div>
      ),
      code: `import { CodeIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal" hue="mint">
      <StepperItem value={0}>
        <StepperIndicator><CodeIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>构建镜像</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator><ShieldCheckIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>安全检查</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator><PulseIcon size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>上线观测</StepperTitle></StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
    },
  ],
}

export default demo
