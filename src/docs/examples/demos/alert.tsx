import * as React from 'react'
import { LightningIcon } from '@phosphor-icons/react'
import {
  Alert,
  AlertAction,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function AlertDismissibleDemo() {
  const [visible, setVisible] = React.useState(true)
  if (!visible) {
    return (
      <Button size="sm" variant="secondary" onClick={() => setVisible(true)}>
        重新显示提示
      </Button>
    )
  }
  return (
    <Alert status="warning" className="max-w-lg">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>SSL 证书将在 7 天后到期</AlertTitle>
        <AlertDescription>请尽快完成自动续签检查，避免边缘节点中断。</AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="soft" hue="peach">续签</Button>
      </AlertAction>
      <AlertClose onClick={() => setVisible(false)} />
    </Alert>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert status="info">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>新版本已就绪</AlertTitle>
            <AlertDescription>刷新页面即可启用 v2.4 的增量同步引擎。</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert status="normal">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>备份已完成</AlertTitle>
            <AlertDescription>14 个数据卷快照已同步至异地容灾节点。</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert status="error">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Webhook 推送失败</AlertTitle>
            <AlertDescription>目标接口连续 3 次返回 502，已暂停重试。</AlertDescription>
          </AlertContent>
        </Alert>
      </div>
    ),
    code: `import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <Alert status="info">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>新版本已就绪</AlertTitle>
        <AlertDescription>刷新页面即可启用 v2.4 的增量同步引擎。</AlertDescription>
      </AlertContent>
    </Alert>
  )
}`,
  },
  examples: [
    {
      id: 'action-and-close',
      title: '带操作与关闭',
      render: () => <AlertDismissibleDemo />,
      code: `import { Alert, AlertAction, AlertClose, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <Alert status="warning">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>SSL 证书将在 7 天后到期</AlertTitle>
        <AlertDescription>请尽快完成自动续签检查。</AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="soft" hue="peach">续签</Button>
      </AlertAction>
      <AlertClose onClick={() => {}} />
    </Alert>
  )
}`,
    },
    {
      id: 'variants-and-custom',
      title: '实色浅底、停用状态与自定义色系',
      description: 'variant="tinted" 增强底色；支持 status="disabled"、hue 覆盖与自定义 AlertIcon。',
      render: () => (
        <div className="flex w-full max-w-lg flex-col gap-3">
          <Alert status="normal" variant="tinted">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>灰度流量已切满 100%</AlertTitle>
              <AlertDescription>过去 30 分钟错误率为 0%，可清理旧版本镜像。</AlertDescription>
            </AlertContent>
          </Alert>
          <Alert status="disabled">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>定时归档任务已暂停</AlertTitle>
            </AlertContent>
          </Alert>
          <Alert hue="accent" variant="tinted">
            <AlertIcon>
              <LightningIcon size={16} weight="duotone" />
            </AlertIcon>
            <AlertContent>
              <AlertTitle>已启用边缘加速引擎</AlertTitle>
              <AlertDescription>静态资源命中率提升至 98.4%。</AlertDescription>
            </AlertContent>
          </Alert>
        </div>
      ),
      code: `import { LightningIcon } from '@phosphor-icons/react'
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Alert status="normal" variant="tinted">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>灰度流量已切满 100%</AlertTitle>
          <AlertDescription>过去 30 分钟错误率为 0%。</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert status="disabled">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>定时归档任务已暂停</AlertTitle>
        </AlertContent>
      </Alert>
      <Alert hue="accent" variant="tinted">
        <AlertIcon><LightningIcon size={16} weight="duotone" /></AlertIcon>
        <AlertContent>
          <AlertTitle>已启用边缘加速引擎</AlertTitle>
        </AlertContent>
      </Alert>
    </div>
  )
}`,
    },
  ],
}

export default demo
