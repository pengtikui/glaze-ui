import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { HueTag } from '@/components/ui/hue-tag'
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusPill } from '@/components/ui/status-pill'
import { SIDE_LABEL } from './shared-overlays'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <PreviewCard>
        <PreviewCardTrigger
          render={
            <a href="#preview" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-accent-700 underline">
              order-service
            </a>
          }
        />
        <PreviewCardContent>
          <div className="flex flex-col gap-1.5">
            <span className="font-glaze-display text-base font-semibold text-glaze-n900">订单服务</span>
            <p className="m-0 text-sm text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
          </div>
        </PreviewCardContent>
      </PreviewCard>
    ),
    code: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">order-service</a>} />
      <PreviewCardContent>
        <div className="flex flex-col gap-1.5">
          <span className="font-semibold">订单服务</span>
          <p className="text-sm text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
  },
  examples: [
    {
      id: 'member-and-metric',
      title: '名片与指标',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <PreviewCard>
            <PreviewCardTrigger
              render={
                <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-n900 underline decoration-glaze-accent-500/50 underline-offset-4">
                  @林知行
                </a>
              }
            />
            <PreviewCardContent side="bottom">
              <div className="flex w-60 flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar size="md"><AvatarFallback>林</AvatarFallback></Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-glaze-n900">林知行</span>
                    <span className="text-xs text-glaze-n600">前端工程师</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <StatusPill status="normal" size="sm">在线</StatusPill>
                  <HueTag size="xs">交易组</HueTag>
                </div>
              </div>
            </PreviewCardContent>
          </PreviewCard>

          <PreviewCard>
            <PreviewCardTrigger
              render={
                <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-accent-700 underline decoration-glaze-accent-700/40 underline-offset-4">
                  cn-sh-edge-01 (48.2k/s)
                </a>
              }
            />
            <PreviewCardContent side="top">
              <div className="flex w-56 flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-glaze-n900">近 6 小时吞吐</span>
                  <span className="font-glaze-display text-base font-semibold text-glaze-n900">48.2k/s</span>
                </div>
                <SparkChart data={[31, 36, 33, 42, 45, 48]} variant="area" className="h-10.5" showTooltip={false} />
              </div>
            </PreviewCardContent>
          </PreviewCard>
        </div>
      ),
      code: `import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">@林知行</a>} />
      <PreviewCardContent side="bottom">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Avatar><AvatarFallback>林</AvatarFallback></Avatar>
            <div>
              <div className="font-semibold">林知行</div>
              <div className="text-xs text-glaze-n600">前端工程师</div>
            </div>
          </div>
          <StatusPill status="normal" size="sm">在线</StatusPill>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
    },
    {
      id: 'placements',
      title: '弹出方向',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-4 text-sm">
          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <PreviewCard key={side}>
              <PreviewCardTrigger
                render={
                  <a
                    href="#example-placements"
                    onClick={(e) => e.preventDefault()}
                    className="rounded-full bg-glaze-n25 px-3.5 py-1.5 font-semibold text-glaze-n900 no-underline hover:bg-glaze-accent-100"
                  >
                    {SIDE_LABEL[side]}
                  </a>
                }
              />
              <PreviewCardContent side={side}>
                <div className="text-xs text-glaze-n700">
                  <strong className="text-glaze-n900">side=&quot;{side}&quot;</strong>
                </div>
              </PreviewCardContent>
            </PreviewCard>
          ))}
        </div>
      ),
      code: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <div className="flex gap-3">
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">上方</a>} />
        <PreviewCardContent side="top">side="top"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">右侧</a>} />
        <PreviewCardContent side="right">side="right"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">下方</a>} />
        <PreviewCardContent side="bottom">side="bottom"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">左侧</a>} />
        <PreviewCardContent side="left">side="left"</PreviewCardContent>
      </PreviewCard>
    </div>
  )
}`,
    },
    {
      id: 'delay-and-align',
      title: '延迟时间与对齐',
      description: 'PreviewCardTrigger 的 delay 与 closeDelay 控制悬停开合延迟，align 调整面板对齐。',
      minHeight: 150,
      render: () => (
        <PreviewCard>
          <PreviewCardTrigger
            delay={0}
            closeDelay={300}
            render={
              <a
                href="#example-delay-and-align"
                className="font-semibold text-glaze-accent-700 underline underline-offset-4"
              >
                order-api-v2
              </a>
            }
          />
          <PreviewCardContent side="bottom" align="start" sideOffset={10}>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold">order-api-v2</span>
              <span className="text-xs text-glaze-n600">0ms 立即展开 · 移出 300ms 后关闭</span>
            </div>
          </PreviewCardContent>
        </PreviewCard>
      ),
      code: `import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger delay={0} closeDelay={300} render={<a href="#">order-api-v2</a>} />
      <PreviewCardContent side="bottom" align="start" sideOffset={10}>
        0ms 立即展开 · 移出 300ms 后关闭
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
    },
  ],
}

export default demo
