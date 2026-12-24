import * as React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function AccordionControlledDemo() {
  const allKeys = ['network', 'storage', 'security']
  const [openItems, setOpenItems] = React.useState<string[]>(['network'])
  const allOpen = openItems.length === allKeys.length

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-glaze-n600">已展开 {openItems.length} / 3 项</span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setOpenItems(allOpen ? [] : allKeys)}
        >
          {allOpen ? '全部收起' : '全部展开'}
        </Button>
      </div>
      <Accordion multiple value={openItems} onValueChange={(val) => setOpenItems(val as string[])}>
        <AccordionItem value="network">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              网络与边缘加速
              <span className="text-xs font-normal text-glaze-n600">Anycast BGP · TLS 1.3</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            全球 42 个边缘接入点自动开启 HTTP/3 QUIC 加速与智能健康探测。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="storage">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              持久化快照策略
              <span className="text-xs font-normal text-glaze-n600">每 6 小时增量归档</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            异地双活冷备份，最快 30 秒完成卷级恢复。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              零信任访问控制
              <span className="text-xs font-normal text-glaze-n600">mTLS 双向证书校验</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            内部东西向微服务流量默认加密并按最小权限签发短期令牌。
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-md">
        <Accordion defaultValue={['a']}>
          <AccordionItem value="a">
            <AccordionTrigger>怎么申请发票？</AccordionTrigger>
            <AccordionContent>
              付款后在「订单详情」里申请，电子发票 1 个工作日内发到邮箱。
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>可以用哪些方式付款？</AccordionTrigger>
            <AccordionContent>
              支付宝、微信支付和银行卡。企业客户可以对公转账。
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="c">
            <AccordionTrigger>订阅可以随时取消吗？</AccordionTrigger>
            <AccordionContent>
              可以。取消后当前计费周期内仍可使用，到期不再续费。
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
    code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['a']}>
      <AccordionItem value="a">
        <AccordionTrigger>怎么申请发票？</AccordionTrigger>
        <AccordionContent>
          付款后在「订单详情」里申请，电子发票 1 个工作日内发到邮箱。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>可以用哪些方式付款？</AccordionTrigger>
        <AccordionContent>
          支付宝、微信支付和银行卡。企业客户可以对公转账。
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
  },
  examples: [
    {
      id: 'multiple-controlled',
      title: '多项展开',
      render: () => <AccordionControlledDemo />,
      code: `import * as React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

export function Example() {
  const [openItems, setOpenItems] = React.useState<string[]>(['network'])
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setOpenItems(['network', 'storage'])}>
        全部展开
      </Button>
      <Accordion multiple value={openItems} onValueChange={(v) => setOpenItems(v as string[])}>
        <AccordionItem value="network">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              网络与边缘加速
              <span className="text-xs font-normal text-glaze-n600">Anycast BGP · TLS 1.3</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            全球 42 个边缘接入点自动开启 HTTP/3 加速。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="storage">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              持久化快照策略
              <span className="text-xs font-normal text-glaze-n600">每 6 小时增量归档</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            异地双活冷备份，秒级恢复。
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}`,
    },
    {
      id: 'rich-subtitle',
      title: '副标题',
      render: () => (
        <div className="w-full max-w-md">
          <Accordion defaultValue={['node-1']}>
            <AccordionItem value="node-1">
              <AccordionTrigger>
                <span className="flex min-w-0 flex-col">
                  华东主集群 · cn-sh-01
                  <span className="text-xs font-normal text-glaze-n600">14 节点在线 · 延迟 11ms</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <StatusPill status="normal" size="sm">健康检查通过</StatusPill>
                  <HueTag tone="neutral" size="xs">Kubernetes 1.31</HueTag>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="node-2">
              <AccordionTrigger>
                <span className="flex min-w-0 flex-col">
                  亚太边缘集群 · ap-sg-02
                  <span className="text-xs font-normal text-glaze-n600">6 节点在线 · 磁盘水位 84%</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <StatusPill status="warning" size="sm">建议扩容存储卷</StatusPill>
                  <HueTag tone="neutral" size="xs">自动伸缩开启</HueTag>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ),
      code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Accordion defaultValue={['node-1']}>
      <AccordionItem value="node-1">
        <AccordionTrigger>
          <span className="flex min-w-0 flex-col">
            华东主集群
            <span className="text-xs font-normal text-glaze-n600">14 节点在线 · 延迟 11ms</span>
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <StatusPill status="normal" size="sm">健康检查通过</StatusPill>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
    },
    {
      id: 'disabled-item',
      title: '禁用单项',
      render: () => (
        <div className="w-full max-w-md">
          <Accordion defaultValue={['basic']}>
            <AccordionItem value="basic">
              <AccordionTrigger>基础配置</AccordionTrigger>
              <AccordionContent>支持自由修改实例规格与自动备份周期。</AccordionContent>
            </AccordionItem>
            <AccordionItem value="enterprise" disabled>
              <AccordionTrigger>专属合规审计（企业版）</AccordionTrigger>
              <AccordionContent>未开通</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ),
      code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['basic']}>
      <AccordionItem value="basic">
        <AccordionTrigger>基础配置</AccordionTrigger>
        <AccordionContent>支持自由修改实例规格与自动备份周期。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="enterprise" disabled>
        <AccordionTrigger>专属合规审计（企业版）</AccordionTrigger>
        <AccordionContent>未开通</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
    },
  ],
}

export default demo
