import * as React from 'react'
import { cn } from 'cn'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

type Preset = 'default' | 'docs' | 'chat' | 'reading' | 'compact'

interface Rhythm {
  /** Body size in px. */
  size: number
  leading: number
  /** Block spacing in em. */
  flow: number
}

/** Mirrors the variable values each preset sets in registry/glaze/styles/typeset.css. */
const PRESETS: Record<Preset, { label: string; rhythm: Rhythm; note: string }> = {
  default: { label: '默认', rhythm: { size: 16, leading: 1.75, flow: 1.25 }, note: '继承容器字号，通用场景' },
  docs: { label: 'docs', rhythm: { size: 15, leading: 1.75, flow: 1.1 }, note: '文档与知识库' },
  chat: { label: 'chat', rhythm: { size: 16, leading: 1.6, flow: 0.9 }, note: '聊天气泡与流式回答' },
  reading: { label: 'reading', rhythm: { size: 17, leading: 1.85, flow: 1.5 }, note: '长文与发布日志' },
  compact: { label: 'compact', rhythm: { size: 13, leading: 1.55, flow: 0.75 }, note: '卡片、浮层与侧栏' },
}

const SURFACES: { value: TileTone; label: string }[] = [
  { value: 'white', label: '白色瓷砖' },
  { value: 'sky', label: '柔彩瓷砖' },
  { value: 'ink', label: '深色瓷砖' },
]

function PlaygroundBody() {
  const [preset, setPreset] = React.useState<Preset>('docs')
  const [rhythm, setRhythm] = React.useState<Rhythm>(PRESETS.docs.rhythm)
  const [surface, setSurface] = React.useState<TileTone>('white')

  const base = PRESETS[preset].rhythm
  const inherit = surface !== 'white'

  const overrides = [
    rhythm.size !== base.size && `--typeset-size: ${rhythm.size}px`,
    rhythm.leading !== base.leading && `--typeset-leading: ${rhythm.leading}`,
    rhythm.flow !== base.flow && `--typeset-flow: ${rhythm.flow}em`,
  ].filter(Boolean) as string[]

  const className = cn('typeset', preset !== 'default' && `typeset-${preset}`, inherit && 'typeset-inherit')
  const snippet = `<div class="${className}"${overrides.length ? ` style="${overrides.join('; ')}"` : ''}>\n  …rendered Markdown…\n</div>`

  const style = {
    '--typeset-size': `${rhythm.size}px`,
    '--typeset-leading': String(rhythm.leading),
    '--typeset-flow': `${rhythm.flow}em`,
  } as React.CSSProperties

  const selectPreset = (next: Preset) => {
    setPreset(next)
    setRhythm(PRESETS[next].rhythm)
  }

  return (
    <div className="flex flex-col gap-4">
      <Tile tone="white" size="f" padding="compact" className="justify-start gap-5">
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-glaze-n600">预设</span>
            <SegmentedControl
              size="sm"
              value={preset}
              onValueChange={selectPreset}
              ariaLabel="Typeset 预设"
              listClassName="flex-wrap"
              options={(Object.keys(PRESETS) as Preset[]).map((key) => ({ value: key, label: PRESETS[key].label }))}
            />
            <span className="text-[12px] text-glaze-n600">{PRESETS[preset].note}</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-glaze-n600">承载表面</span>
            <SegmentedControl
              size="sm"
              value={surface}
              onValueChange={setSurface}
              ariaLabel="承载表面"
              listClassName="flex-wrap"
              options={SURFACES}
            />
            <span className="text-[12px] text-glaze-n600">
              {inherit ? '已追加 typeset-inherit，墨色跟随瓷砖前景色' : '使用 Glaze 中性色阶与色相 Token'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
          <Slider
            label="字号 size"
            showValue
            unit="px"
            min={12}
            max={20}
            step={1}
            value={rhythm.size}
            onValueChange={(value) => setRhythm((prev) => ({ ...prev, size: value as number }))}
          />
          <Slider
            label="行高 leading"
            showValue
            min={1.3}
            max={2.1}
            step={0.05}
            value={rhythm.leading}
            onValueChange={(value) => setRhythm((prev) => ({ ...prev, leading: Number((value as number).toFixed(2)) }))}
          />
          <Slider
            label="块间距 flow"
            showValue
            unit="em"
            min={0.5}
            max={2}
            step={0.05}
            value={rhythm.flow}
            onValueChange={(value) => setRhythm((prev) => ({ ...prev, flow: Number((value as number).toFixed(2)) }))}
          />
        </div>

        <pre className="m-0 overflow-x-auto rounded-control bg-glaze-n25 p-3 font-glaze-mono text-[11.5px] leading-[1.6] text-glaze-n900">
          {snippet}
        </pre>
      </Tile>

      <Tile tone={surface} size="f" className="justify-start">
        <div className={className} style={style}>
          <h2>把排版交给容器</h2>
          <p>
            渲染后的 Markdown 没有类名可用。给外层加上 <code>typeset</code>，标题、段落、
            <a href="#typeset-vars">链接</a>、<strong>强调</strong>、<mark>高亮</mark>与{' '}
            <kbd>⌘</kbd> <kbd>K</kbd> 这样的按键都会获得一致的 Glaze 节奏。
          </p>
          <h3>三个变量控制节奏</h3>
          <ul>
            <li>
              <code>--typeset-size</code>：正文字号，标题按比例跟随
            </li>
            <li>
              <code>--typeset-leading</code>：正文行高
            </li>
            <li>
              <code>--typeset-flow</code>：块与块之间的垂直间距
              <ul>
                <li>标题上方更宽，标题下方更紧</li>
                <li>列表与引用内部自动收紧</li>
              </ul>
            </li>
          </ul>
          <blockquote>
            <p>间距只使用上外边距，流式输出追加内容时，已渲染的部分不会跳动。</p>
          </blockquote>
          <div className="typeset-scroll">
            <table>
              <thead>
                <tr>
                  <th>预设</th>
                  <th>字号</th>
                  <th>行高</th>
                  <th>适用场景</th>
                </tr>
              </thead>
              <tbody>
                {(Object.keys(PRESETS) as Preset[]).slice(1).map((key) => (
                  <tr key={key}>
                    <td>
                      <code>typeset-{key}</code>
                    </td>
                    <td>{PRESETS[key].rhythm.size}px</td>
                    <td>{PRESETS[key].rhythm.leading}</td>
                    <td>{PRESETS[key].note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <pre>
            <code>{`<article class="typeset typeset-docs">\n  <Content />\n</article>`}</code>
          </pre>
          <div className="not-typeset flex flex-wrap items-center gap-2.5 rounded-inner bg-glaze-n25 p-3.5 text-glaze-n900">
            <StatusPill status="info" label="not-typeset" />
            <span className="text-[13px] text-glaze-n700">这一块被排除在外，内部组件保持自己的样式</span>
            <Button size="sm" variant="secondary" className="ml-auto">
              嵌入组件
            </Button>
          </div>
          <hr />
          <p>
            <small>Typeset 不设置最大宽度，行长由容器决定，例如 max-w-[68ch]。</small>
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
