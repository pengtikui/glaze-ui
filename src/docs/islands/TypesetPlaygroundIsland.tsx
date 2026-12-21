import * as React from 'react'
import { cn } from 'cn'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { useLocale } from '@/docs/router'

type Preset = 'default' | 'docs' | 'chat' | 'reading' | 'compact'

interface Metrics {
  /** Body size in px. */
  size: number
  leading: number
  /** Block spacing in em. */
  flow: number
}

/** Mirrors the variable values each preset sets in registry/glaze/styles/typeset.css. */
const PRESETS: Record<Preset, { metrics: Metrics }> = {
  default: { metrics: { size: 16, leading: 1.75, flow: 1.25 } },
  docs: { metrics: { size: 15, leading: 1.75, flow: 1.1 } },
  chat: { metrics: { size: 16, leading: 1.6, flow: 0.9 } },
  reading: { metrics: { size: 17, leading: 1.85, flow: 1.5 } },
  compact: { metrics: { size: 13, leading: 1.55, flow: 0.75 } },
}

const SURFACE_TONES: TileTone[] = ['white', 'sky', 'ink']

const TYPESET_COPY_ZH = {
  presetLabels: { default: '默认', docs: 'docs', chat: 'chat', reading: 'reading', compact: 'compact' } as Record<Preset, string>,
  presetNotes: {
    default: '字号跟随容器',
    docs: '文档、知识库',
    chat: '聊天气泡、AI 回答',
    reading: '长文章',
    compact: '卡片、浮层、侧栏',
  } as Record<Preset, string>,
  surfaces: { white: '白色', sky: '柔彩', ink: '深色' } as Record<string, string>,
  preset: '预设',
  presetAria: 'Typeset 预设',
  surface: '背景',
  size: '字号',
  leading: '行高',
  flow: '段落间距',
  sample: {
    title: '3.2 版本更新',
    featuresTitle: '新功能',
    features: ['导出支持 CSV 和 Excel', '表格可以冻结首列'],
    darkMode: '新增暗色模式',
    darkModeItems: ['跟随系统', '手动切换'],
    quote: '升级前请先备份数据。',
    tableHead: ['套餐', '单次导出上限', '保留时间'],
    tableRows: [
      ['免费版', '1 万行', '7 天'],
      ['团队版', '100 万行', '90 天'],
      ['企业版', '不限', '永久'],
    ],
    published: '已发布',
    details: '查看详情',
    date: '2026 年 11 月 27 日发布',
  },
}

const TYPESET_COPY: Record<Locale, typeof TYPESET_COPY_ZH> = {
  'zh-CN': TYPESET_COPY_ZH,
  en: {
    presetLabels: { default: 'default', docs: 'docs', chat: 'chat', reading: 'reading', compact: 'compact' },
    presetNotes: {
      default: 'Size follows the container',
      docs: 'Docs, knowledge bases',
      chat: 'Chat bubbles, AI answers',
      reading: 'Long-form articles',
      compact: 'Cards, overlays, sidebars',
    },
    surfaces: { white: 'White', sky: 'Pastel', ink: 'Dark' },
    preset: 'Preset',
    presetAria: 'Typeset preset',
    surface: 'Background',
    size: 'Font size',
    leading: 'Line height',
    flow: 'Paragraph spacing',
    sample: {
      title: 'Release 3.2',
      featuresTitle: 'New features',
      features: ['Export to CSV and Excel', 'Freeze the first table column'],
      darkMode: 'Dark mode',
      darkModeItems: ['Follow system', 'Manual toggle'],
      quote: 'Back up your data before upgrading.',
      tableHead: ['Plan', 'Rows per export', 'Retention'],
      tableRows: [
        ['Free', '10K rows', '7 days'],
        ['Team', '1M rows', '90 days'],
        ['Enterprise', 'Unlimited', 'Forever'],
      ],
      published: 'Published',
      details: 'View details',
      date: 'Released November 27, 2026',
    },
  },
}

function PlaygroundBody() {
  const locale = useLocale()
  const copy = TYPESET_COPY[locale]
  const sample = copy.sample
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
            <span className="text-[12px] font-semibold text-glaze-n600">{copy.preset}</span>
            <SegmentedControl
              size="sm"
              value={preset}
              onValueChange={selectPreset}
              aria-label={copy.presetAria}
              className="flex-wrap"
              options={(Object.keys(PRESETS) as Preset[]).map((key) => ({ value: key, label: copy.presetLabels[key] }))}
            />
            <span className="text-[12px] text-glaze-n600">{copy.presetNotes[preset]}</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-glaze-n600">{copy.surface}</span>
            <SegmentedControl
              size="sm"
              value={surface}
              onValueChange={setSurface}
              aria-label={copy.surface}
              className="flex-wrap"
              options={SURFACE_TONES.map((value) => ({ value, label: copy.surfaces[value] }))}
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
              <SliderLabel>{copy.size}</SliderLabel>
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
              <SliderLabel>{copy.leading}</SliderLabel>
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
              <SliderLabel>{copy.flow}</SliderLabel>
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
          <h2>{sample.title}</h2>
          {locale === 'en' ? (
            <p>
              We rewrote <a href="#">export</a>: large files now export <strong>about 3× faster</strong>, and we fixed{' '}
              <mark>12</mark> known issues. Press <kbd>⌘</kbd> <kbd>K</kbd> to open search at any time.
            </p>
          ) : (
            <p>
              这次重写了<a href="#">导出功能</a>，大文件导出<strong>快了约 3 倍</strong>，并修复了{' '}
              <mark>12 个</mark>已知问题。按 <kbd>⌘</kbd> <kbd>K</kbd> 可以随时打开搜索。
            </p>
          )}
          <h3>{sample.featuresTitle}</h3>
          <ul>
            {sample.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>
              {sample.darkMode}
              <ul>
                {sample.darkModeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          </ul>
          <blockquote>
            <p>{sample.quote}</p>
          </blockquote>
          <div className="typeset-scroll">
            <table>
              <thead>
                <tr>
                  {sample.tableHead.map((cell) => (
                    <th key={cell}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sample.tableRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <pre>
            <code>{`npm install example@3.2.0`}</code>
          </pre>
          <div className="not-typeset flex flex-wrap items-center gap-2.5 rounded-inner bg-glaze-n25 p-3.5 text-glaze-n900">
            <StatusPill status="normal">{sample.published}</StatusPill>
            <code className="font-glaze-mono text-[12px] text-glaze-n600">not-typeset</code>
            <Button size="sm" variant="secondary" className="ml-auto">
              {sample.details}
            </Button>
          </div>
          <hr />
          <p>
            <small>{sample.date}</small>
          </p>
        </div>
      </Tile>
    </div>
  )
}

export function TypesetPlaygroundIsland({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  return (
    <GlazeProviders pathname={localizePath('/docs/typeset', locale)} locale={locale}>
      <PlaygroundBody />
    </GlazeProviders>
  )
}
