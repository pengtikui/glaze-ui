import * as React from 'react'
import { cn } from 'cn'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

type Preset = 'default' | 'docs' | 'chat' | 'reading' | 'compact'

interface Metrics {
  /** Body size in px. */
  size: number
  leading: number
  /** Block spacing in em. */
  flow: number
}

/** Mirrors the variable values each preset sets in registry/glaze/styles/typeset.css. */
const PRESETS: Record<Preset, { label: string; metrics: Metrics; note: string }> = {
  default: { label: '默认', metrics: { size: 16, leading: 1.75, flow: 1.25 }, note: '字号跟随容器' },
  docs: { label: 'docs', metrics: { size: 15, leading: 1.75, flow: 1.1 }, note: '文档、知识库' },
  chat: { label: 'chat', metrics: { size: 16, leading: 1.6, flow: 0.9 }, note: '聊天气泡、AI 回答' },
  reading: { label: 'reading', metrics: { size: 17, leading: 1.85, flow: 1.5 }, note: '长文章' },
  compact: { label: 'compact', metrics: { size: 13, leading: 1.55, flow: 0.75 }, note: '卡片、浮层、侧栏' },
}

const SURFACES: { value: TileTone; label: string }[] = [
  { value: 'white', label: '白色' },
  { value: 'sky', label: '柔彩' },
  { value: 'ink', label: '深色' },
]

function PlaygroundBody() {
  const [preset, setPreset] = React.useState<Preset>('docs')
  const [metrics, setMetrics] = React.useState<Metrics>(PRESETS.docs.metrics)
  const [surface, setSurface] = React.useState<TileTone>('white')

  const base = PRESETS[preset].metrics
  const inherit = surface !== 'white'

  const overrides = [
    metrics.size !== base.size && `--typeset-size: ${metrics.size}px`,
    metrics.leading !== base.leading && `--typeset-leading: ${metrics.leading}`,
    metrics.flow !== base.flow && `--typeset-flow: ${metrics.flow}em`,
  ].filter(Boolean) as string[]

  const className = cn('typeset', preset !== 'default' && `typeset-${preset}`, inherit && 'typeset-inherit')
  const snippet = `<div class="${className}"${overrides.length ? ` style="${overrides.join('; ')}"` : ''}>\n  …\n</div>`

  const style = {
    '--typeset-size': `${metrics.size}px`,
    '--typeset-leading': String(metrics.leading),
    '--typeset-flow': `${metrics.flow}em`,
  } as React.CSSProperties

  const selectPreset = (next: Preset) => {
    setPreset(next)
    setMetrics(PRESETS[next].metrics)
  }

  return (
    <div className="flex flex-col gap-4">
      <Tile tone="white" size="f" className="p-5 justify-start gap-5">
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-glaze-n600">预设</span>
            <SegmentedControl
              size="sm"
              value={preset}
              onValueChange={selectPreset}
              aria-label="Typeset 预设"
              className="flex-wrap"
              options={(Object.keys(PRESETS) as Preset[]).map((key) => ({ value: key, label: PRESETS[key].label }))}
            />
            <span className="text-[12px] text-glaze-n600">{PRESETS[preset].note}</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-glaze-n600">背景</span>
            <SegmentedControl
              size="sm"
              value={surface}
              onValueChange={setSurface}
              aria-label="背景"
              className="flex-wrap"
              options={SURFACES}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
          <Slider
            min={12}
            max={20}
            step={1}
            value={metrics.size}
            onValueChange={(value) => setMetrics((prev) => ({ ...prev, size: value as number }))}
          >
            <div className="flex items-center justify-between">
              <SliderLabel>字号</SliderLabel>
              <SliderValue>{(values) => `${values[0]}px`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
          <Slider
            min={1.3}
            max={2.1}
            step={0.05}
            value={metrics.leading}
            onValueChange={(value) => setMetrics((prev) => ({ ...prev, leading: Number((value as number).toFixed(2)) }))}
          >
            <div className="flex items-center justify-between">
              <SliderLabel>行高</SliderLabel>
              <SliderValue />
            </div>
            <SliderControl />
          </Slider>
          <Slider
            min={0.5}
            max={2}
            step={0.05}
            value={metrics.flow}
            onValueChange={(value) => setMetrics((prev) => ({ ...prev, flow: Number((value as number).toFixed(2)) }))}
          >
            <div className="flex items-center justify-between">
              <SliderLabel>段落间距</SliderLabel>
              <SliderValue>{(values) => `${values[0]}em`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>

        <pre className="m-0 overflow-x-auto rounded-control bg-glaze-n25 p-3 font-glaze-mono text-[12px] leading-[1.6] text-glaze-n900">
          {snippet}
        </pre>
      </Tile>

      <Tile tone={surface} size="f" className="justify-start">
        <div className={className} style={style}>
          <h2>3.2 版本更新</h2>
          <p>
            这次重写了<a href="#">导出功能</a>，大文件导出<strong>快了约 3 倍</strong>，并修复了{' '}
            <mark>12 个</mark>已知问题。按 <kbd>⌘</kbd> <kbd>K</kbd> 可以随时打开搜索。
          </p>
          <h3>新功能</h3>
          <ul>
            <li>导出支持 CSV 和 Excel</li>
            <li>表格可以冻结首列</li>
            <li>
              新增暗色模式
              <ul>
                <li>跟随系统</li>
                <li>手动切换</li>
              </ul>
            </li>
          </ul>
          <blockquote>
            <p>升级前请先备份数据。</p>
          </blockquote>
          <div className="typeset-scroll">
            <table>
              <thead>
                <tr>
                  <th>套餐</th>
                  <th>单次导出上限</th>
                  <th>保留时间</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>免费版</td>
                  <td>1 万行</td>
                  <td>7 天</td>
                </tr>
                <tr>
                  <td>团队版</td>
                  <td>100 万行</td>
                  <td>90 天</td>
                </tr>
                <tr>
                  <td>企业版</td>
                  <td>不限</td>
                  <td>永久</td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre>
            <code>{`npm install example@3.2.0`}</code>
          </pre>
          <div className="not-typeset flex flex-wrap items-center gap-2.5 rounded-inner bg-glaze-n25 p-3.5 text-glaze-n900">
            <StatusPill status="normal">已发布</StatusPill>
            <code className="font-glaze-mono text-[12px] text-glaze-n600">not-typeset</code>
            <Button size="sm" variant="secondary" className="ml-auto">
              查看详情
            </Button>
          </div>
          <hr />
          <p>
            <small>2026 年 11 月 27 日发布</small>
          </p>
        </div>
      </Tile>
    </div>
  )
}

export function TypesetPlaygroundIsland() {
  return (
    <GlazeProviders pathname="/docs/typeset">
      <PlaygroundBody />
    </GlazeProviders>
  )
}
