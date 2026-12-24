import { StatusDot } from '@/components/ui/status-dot'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-6">
        {(['normal', 'warning', 'error', 'info', 'disabled'] as const).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <StatusDot status={s} mode="ripple" size="lg" />
            <span className="text-sm font-medium text-glaze-n700">{s}</span>
          </div>
        ))}
      </div>
    ),
    code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return <StatusDot status="normal" mode="ripple" size="lg" />
}`,
  },
  examples: [
    {
      id: 'modes',
      title: '动效',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex items-center gap-2.5">
            <StatusDot status="normal" mode="static" size="lg" />
            <span className="text-sm font-medium">static</span>
          </div>
          <div className="flex items-center gap-2.5">
            <StatusDot status="normal" mode="ripple" size="lg" />
            <span className="text-sm font-medium">ripple</span>
          </div>
          <div className="flex items-center gap-2.5">
            <StatusDot status="error" mode="blink" size="lg" />
            <span className="text-sm font-medium">blink</span>
          </div>
        </div>
      ),
      code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <StatusDot status="normal" mode="static" size="lg" />
      <StatusDot status="normal" mode="ripple" size="lg" />
      <StatusDot status="error" mode="blink" size="lg" />
    </div>
  )
}`,
    },
    {
      id: 'sizes-and-color',
      title: '尺寸与颜色',
      description: 'className 里写 size-* 改直径、text-* 换颜色。',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <StatusDot status="info" size="sm" />
            <span className="text-xs text-glaze-n600">sm</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot status="info" size="md" />
            <span className="text-xs text-glaze-n600">md</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot status="info" size="lg" />
            <span className="text-xs text-glaze-n600">lg</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot mode="ripple" className="text-glaze-accent-500 size-3.5" />
            <span className="text-xs text-glaze-n600">14px 自定义色</span>
          </div>
        </div>
      ),
      code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <StatusDot status="info" size="sm" />
      <StatusDot status="info" size="md" />
      <StatusDot status="info" size="lg" />
      <StatusDot mode="ripple" className="text-glaze-accent-500 size-3.5" />
    </div>
  )
}`,
    },
  ],
}

export default demo
