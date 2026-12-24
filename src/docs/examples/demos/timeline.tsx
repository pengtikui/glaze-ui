import { Pulse, ShieldCheck, WarningCircle } from '@phosphor-icons/react'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Timeline className="max-w-md">
        <TimelineItem status="normal">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>生产环境发布完成</TimelineTitle>
            <TimelineDescription>14 个边缘节点已切换至 v2.5.0</TimelineDescription>
            <TimelineTime>10:24</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem status="info">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>灰度验证通过</TimelineTitle>
            <TimelineTime>10:12</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem status="warning">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>触发自动扩容</TimelineTitle>
            <TimelineTime>09:48</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    ),
    code: `import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>生产环境发布完成</TimelineTitle>
          <TimelineDescription>14 个边缘节点已切换至 v2.5.0</TimelineDescription>
          <TimelineTime>10:24</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}`,
  },
  examples: [
    {
      id: 'icon-dots-and-statuses',
      title: '图标节点、全部状态与自定义色',
      description: 'TimelineDot 传入图标子元素切换为图标圆点；支持 5 种状态与 color 覆盖。',
      render: () => (
        <Timeline className="max-w-md">
          <TimelineItem status="normal">
            <TimelineConnector />
            <TimelineDot><ShieldCheck size={12} weight="bold" /></TimelineDot>
            <TimelineContent>
              <TimelineTitle>安全扫描通过</TimelineTitle>
              <TimelineDescription>零高危漏洞，镜像已签名</TimelineDescription>
              <TimelineTime>11:05</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="error">
            <TimelineConnector />
            <TimelineDot><WarningCircle size={12} weight="bold" /></TimelineDot>
            <TimelineContent>
              <TimelineTitle>压测节点超限</TimelineTitle>
              <TimelineDescription>华南 2 号机 P99 超过 400ms</TimelineDescription>
              <TimelineTime>10:42</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="info">
            <TimelineConnector />
            <TimelineDot color="var(--glaze-accent-500)"><Pulse size={12} weight="bold" /></TimelineDot>
            <TimelineContent>
              <TimelineTitle>切换流量镜像（自定义颜色）</TimelineTitle>
              <TimelineTime>10:15</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="disabled">
            <TimelineConnector />
            <TimelineDot />
            <TimelineContent>
              <TimelineTitle>旧版本已下线</TimelineTitle>
              <TimelineTime>昨天</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      ),
      code: `import { Pulse, ShieldCheck, WarningCircle } from '@phosphor-icons/react'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot><ShieldCheck size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>安全扫描通过</TimelineTitle>
          <TimelineDescription>零高危漏洞，镜像已签名</TimelineDescription>
          <TimelineTime>11:05</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="error">
        <TimelineConnector />
        <TimelineDot><WarningCircle size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>压测节点超限</TimelineTitle>
          <TimelineTime>10:42</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="info">
        <TimelineConnector />
        <TimelineDot color="var(--glaze-accent-500)"><Pulse size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>切换流量镜像</TimelineTitle>
          <TimelineTime>10:15</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="disabled">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>旧版本已下线</TimelineTitle>
          <TimelineTime>昨天</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}`,
    },
    {
      id: 'on-tinted-tile',
      title: '深色卡片适配',
      surface: 'canvas',
      render: () => (
        <Tile tone="ink" className="w-full max-w-md p-5">
          <Timeline>
            <TimelineItem status="normal">
              <TimelineConnector />
              <TimelineDot />
              <TimelineContent>
                <TimelineTitle>证书自动续签完成</TimelineTitle>
                <TimelineDescription>新证书有效期至 2027-12-20</TimelineDescription>
                <TimelineTime>03:00</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem status="info">
              <TimelineConnector />
              <TimelineDot />
              <TimelineContent>
                <TimelineTitle>触发定时巡检</TimelineTitle>
                <TimelineTime>02:45</TimelineTime>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </Tile>
      ),
      code: `import { Tile } from '@/components/ui/tile'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <Timeline>
        <TimelineItem status="normal">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>证书自动续签完成</TimelineTitle>
            <TimelineDescription>新证书有效期至 2027-12-20</TimelineDescription>
            <TimelineTime>03:00</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </Tile>
  )
}`,
    },
  ],
}

export default demo
