import * as React from 'react'
import { motion } from 'motion/react'
import {
  Bell,
  ChartBar,
  Check,
  Clock,
  Copy,
  Folder,
  Heart,
  List,
  Star,
  Sun,
} from '@phosphor-icons/react'
import {
  Button,
  Grid,
  HueTag,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  SegmentedControl,
  Slider,
  SliderControl,
  StatusPill,
  Switch,
  Tile,
  useToast,
} from '@/components/ui'
import {
  DOCS_FONT_FEATURE_OPTIONS,
  preloadFullAlloVariable,
  useDocsFont,
} from '@/docs/lib/docs-font'
import {
  DURATION,
  EASE_STANDARD,
  MOTION_TOKENS,
} from '@/lib/motion'
import {
  DATAVIZ_PALETTES,
  HUE_HEX,
  HUE_LIST,
  NEUTRALS,
  RADII_TOKENS,
  SEMANTIC_TOKENS,
  SPACING_TOKENS,
  TILE_THEMES,
  TYPOGRAPHY_SCALE,
  type Status,
  type TileTone,
} from '@/lib/tokens'
import { useTheme } from '@/lib/theme'

const TILE_PREVIEW_ORDER: TileTone[] = [
  'sky',
  'mint',
  'peach',
  'lilac',
  'rose',
  'lemon',
  'aqua',
  'periwinkle',
  'coral',
  'sky-dark',
  'lilac-dark',
  'aqua-dark',
  'ink',
]

const SHADE_KEYS = [50, 100, 300, 500, 700, 900] as const

const GRID_SPECS = [
  { k: '容器', v: '1200', n: '最大宽度，两侧边距 24' },
  { k: '列数', v: '4', n: '平板 2 列 · 手机 1 列' },
  { k: '列宽', v: '288', n: '容器 1200 时' },
  { k: '行高', v: '200', n: '手机端改为最小 160' },
  { k: '间隙', v: '16', n: '行列一致' },
  { k: '圆角', v: '28', n: '所有卡片统一' },
]

const ICON_SAMPLES = [Star, Bell, ChartBar, Folder, Heart, Clock, List, Sun, Check]

function SectionHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-4 pb-3 border-b border-glaze-n150">
      <h2 className="m-0 font-glaze-display text-[24px] font-extrabold text-glaze-n900">
        {title}
      </h2>
      {subtitle && <span className="text-[14px] text-glaze-n600">{subtitle}</span>}
    </div>
  )
}

const FoundationsTypographySection = React.memo(function FoundationsTypographySection() {
  const toast = useToast()
  const {
    config: fontConfig,
    modified: fontModified,
    setRoundness,
    setDisplayRoundness,
    toggleFeature,
    commit,
    reset: resetFont,
    cssSnippet: fontCssSnippet,
  } = useDocsFont()
  const fontPresetValue =
    fontConfig.roundness === 0 || fontConfig.roundness === 50 || fontConfig.roundness === 100
      ? String(fontConfig.roundness)
      : '__custom__'

  return (
    <section className="flex flex-col gap-5">
      <SectionHeader
        title="字体"
        subtitle={`Allo + 思源黑体 · ROND ${fontConfig.roundness}${fontConfig.displayRoundness !== null ? ` / ${fontConfig.displayRoundness}` : ''} · 代码 JetBrains Mono`}
      />

      {/* Interactive Allo Roundness & OpenType Specimen */}
      <Tile
        tone="white"
        className="gap-5"
        onPointerEnter={preloadFullAlloVariable}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl
            size="sm"
            aria-label="字体圆角预设"
            value={fontPresetValue}
            onValueChange={(v) => {
              const next = Number(v)
              if (Number.isFinite(next)) setRoundness(next)
            }}
            options={[
              { value: '0', label: '利落 0' },
              { value: '50', label: '柔和 50' },
              { value: '100', label: '圆润 100' },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2">
            {DOCS_FONT_FEATURE_OPTIONS.map((opt) => {
              const active = fontConfig.features.includes(opt.tag)
              return (
                <button
                  key={opt.tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFeature(opt.tag)}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-colors ${
                    active
                      ? 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900'
                      : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className="font-bold opacity-75"
                    style={{ fontFeatureSettings: `"${opt.tag}" 1` }}
                  >
                    {opt.sample}
                  </span>
                </button>
              )
            })}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                navigator.clipboard?.writeText(fontCssSnippet).catch(() => {})
                toast({ title: '已复制字体 CSS', status: 'normal' })
              }}
            >
              <Copy size={13} />
              复制 CSS
            </Button>
            {fontModified && (
              <Button variant="ghost" size="sm" onClick={resetFont}>
                重置
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-glaze-n700">
                {fontConfig.displayRoundness !== null ? '正文圆角' : '全局圆角'}
              </span>
              <span className="font-glaze-mono font-bold text-glaze-n900 tabular-nums">
                ROND {fontConfig.roundness}
              </span>
            </div>
            <Slider
              aria-label="字体圆角"
              min={0}
              max={100}
              step={5}
              value={fontConfig.roundness}
              onValueChange={(v) => setRoundness(Array.isArray(v) ? v[0] : v, { persist: false })}
              onValueCommitted={commit}
            >
              <SliderControl />
            </Slider>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="font-semibold text-glaze-n700">标题与数字单独圆角</span>
              <div className="flex items-center gap-2">
                {fontConfig.displayRoundness !== null && (
                  <span className="font-glaze-mono font-bold text-glaze-sky-900 tabular-nums">
                    ROND {fontConfig.displayRoundness}
                  </span>
                )}
                <Switch
                  size="sm"
                  aria-label="标题与数字单独圆角"
                  checked={fontConfig.displayRoundness !== null}
                  onCheckedChange={(checked) =>
                    setDisplayRoundness(checked ? Math.min(100, fontConfig.roundness + 25) : null)
                  }
                />
              </div>
            </div>
            {fontConfig.displayRoundness !== null ? (
              <Slider
                aria-label="标题与数字圆角"
                min={0}
                max={100}
                step={5}
                hue="sky"
                value={fontConfig.displayRoundness}
                onValueChange={(v) =>
                  setDisplayRoundness(Array.isArray(v) ? v[0] : v, { persist: false })
                }
                onValueCommitted={commit}
              >
                <SliderControl />
              </Slider>
            ) : (
              <span className="flex h-6 items-center text-[12px] text-glaze-n500">
                跟随全局（ROND {fontConfig.roundness}）
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-glaze-n50 pt-4">
          <span className="font-glaze-display text-[32px] leading-tight font-extrabold tracking-[-0.02em] text-glaze-sky-900">
            Allo Glaze · 1,284.90
          </span>
          <span className="text-[15px] text-glaze-n700">
            Aa Bb Gg Il10 469 -&gt; 0123456789
          </span>
        </div>
      </Tile>

      <div className="flex flex-col">
        {TYPOGRAPHY_SCALE.map((t) => {
          const isDisplay = t.family === 'var(--font-display)'
          return (
            <div
              key={t.name}
              className="grid grid-cols-1 md:grid-cols-[120px_1fr_240px] gap-3 md:gap-6 items-center py-3.5 border-b border-glaze-n50"
            >
              <span className="text-[13px] font-semibold text-glaze-n700">
                {t.name}
              </span>
              <span
                className={isDisplay ? 'font-glaze-display' : undefined}
                style={{
                  fontFamily: t.family,
                  fontSize: t.size,
                  lineHeight: t.lh,
                  fontWeight: t.weight,
                  letterSpacing: t.ls,
                  color: t.color,
                }}
              >
                {t.sample}
              </span>
              <span className="text-[12px] text-glaze-n600">{t.spec}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
})

export function FoundationsPage({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const toast = useToast()
  const [gridCols, setGridCols] = React.useState<'4' | '2' | '1'>('4')
  const [motionSwitch, setMotionSwitch] = React.useState(true)

  const { resolvedTheme } = useTheme()
  const isDarkTheme = resolvedTheme === 'dark'

  const copyHex = (value: string, name: string) => {
    // Tokens are CSS variables: resolve to the literal hex of the active theme.
    const token = /^var\((--[\w-]+)\)$/.exec(value)?.[1]
    const hex = token
      ? getComputedStyle(document.documentElement).getPropertyValue(token).trim() || value
      : value
    navigator.clipboard?.writeText(hex).catch(() => {})
    toast({ title: `已复制 ${hex}`, description: name, status: 'normal' })
  }

  return (
    <div className="flex flex-col gap-16">
      {/* Header */}
      {!hideHeader && (
        <header className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
            设计规范
          </h1>
          <span className="text-[14px] text-glaze-n600">颜色 · 字体 · 圆角 · 间距 · 栅格 · 动效</span>
        </header>
      )}

      {/* Color Palette 9 × 6 */}
      <section className="flex flex-col gap-6">
        <SectionHeader title="色板" />
        <div className="overflow-x-auto">
          <div className="min-w-180 flex flex-col gap-3.5">
            <div className="grid grid-cols-[136px_repeat(6,minmax(0,1fr))] gap-x-2.5 text-[12px] text-glaze-n600">
              <span />
              <span>50 · 浅底</span>
              <span>100 · 卡片底</span>
              <span>300 · 描边</span>
              <span>500 · 图表</span>
              <span>700 · 标签</span>
              <span>900 · 标题</span>
            </div>
            {HUE_LIST.map((h) => (
              <div
                key={h.id}
                className="grid grid-cols-[136px_repeat(6,minmax(0,1fr))] gap-2.5 items-start"
              >
                <span className="flex flex-col gap-0.5 pt-2">
                  <span className="text-[15px] font-bold">{h.cn}</span>
                  <span className="text-[12px] text-glaze-n600">{h.en}</span>
                </span>
                {SHADE_KEYS.map((step) => {
                  const fill = h[step]
                  const hex = HUE_HEX[resolvedTheme][h.id][step]
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => copyHex(hex, `${h.cn} ${step}`)}
                      className="group flex flex-col gap-1.5 border-0 bg-transparent p-0 text-left cursor-pointer glaze-focus rounded-[12px]"
                    >
                      <span
                        className="h-13 w-full rounded-[12px] transition-transform duration-150 group-hover:scale-[1.03] group-active:scale-[0.98]"
                        style={{
                          backgroundColor: fill,
                          boxShadow:
                            step === 50
                              ? 'inset 0 0 0 1px color-mix(in srgb, var(--glaze-n900) 7%, transparent)'
                              : 'none',
                        }}
                      />
                      <span className="flex items-center gap-1 font-glaze-mono text-[11px] text-glaze-n700 group-hover:text-glaze-n900">
                        {hex}
                        <Copy size={11} className="opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tile Pairings */}
      <section className="flex flex-col gap-5">
        <SectionHeader title="卡片配色" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(196px,100%),1fr))] gap-4">
          {TILE_PREVIEW_ORDER.map((toneKey) => {
            const t = TILE_THEMES[toneKey]
            return (
              <div
                key={toneKey}
                className="h-42 rounded-tile p-5.5 flex flex-col justify-between"
                style={{ backgroundColor: t.bg, color: t.ink }}
              >
                <span
                  className="flex justify-between text-[13px] font-medium"
                  style={{ color: t.soft }}
                >
                  <span>{t.cn}</span>
                  <span>{t.code}</span>
                </span>
                <span className="flex flex-col gap-2.5">
                  <span className="font-glaze-display text-[40px] leading-10.5 font-extrabold tracking-[-0.03em]">
                    128
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 rounded-[3px] overflow-hidden"
                    style={{ backgroundColor: t.track }}
                  >
                    <span
                      className="block w-[64%] h-full rounded-[3px]"
                      style={{ backgroundColor: t.accent }}
                    />
                  </span>
                </span>
              </div>
            )
          })}
        </div>

{/* Recommended 60 / 30 / 10 mix of white, pastel and dark cards */}
        <div className="flex flex-col gap-2">
          <div className="flex h-3 w-full gap-1">
            <span className="w-[60%] rounded-full bg-glaze-n0" />
            <span className="w-[30%] rounded-full bg-glaze-sky-100" />
            <span className="w-[10%] rounded-full bg-glaze-sky-900" />
          </div>
          <div className="flex text-[12px] font-medium text-glaze-n600">
            <span className="w-[60%]">白色 60%</span>
            <span className="w-[30%]">柔彩 30%</span>
            <span className="w-[10%] whitespace-nowrap">深色 10%</span>
          </div>
        </div>
      </section>

      {/* Neutrals & Semantic */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col gap-5">
          <SectionHeader title="中性色" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {NEUTRALS.map((n) => (
              <button
                key={n.name}
                type="button"
                onClick={() => copyHex(isDarkTheme ? n.darkHex : n.hex, n.name)}
                className="flex items-center gap-3 border-0 bg-transparent p-1.5 -m-1.5 rounded-control text-left hover:bg-glaze-n25 cursor-pointer transition-colors"
              >
                <span
                  className="w-10 h-10 shrink-0 rounded-[12px]"
                  style={{
                    backgroundColor: n.color,
                    boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--glaze-n900) 10%, transparent)',
                  }}
                />
                <span className="flex flex-col">
                  <span className="text-[13px] font-semibold">
                    {n.name}{' '}
                    <span className="font-glaze-mono font-normal text-glaze-n600">
                      {isDarkTheme ? n.darkHex : n.hex}
                    </span>
                  </span>
                  <span className="text-[12px] text-glaze-n600">{n.use}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <SectionHeader title="语义色" />
          <div className="flex flex-col gap-3">
            {(Object.keys(SEMANTIC_TOKENS) as Status[]).map((key) => {
              const m = SEMANTIC_TOKENS[key]
              return (
                <div
                  key={key}
                  className="grid grid-cols-[84px_1fr_auto] items-center gap-4 px-4 py-3 rounded-control"
                  style={{ backgroundColor: m.bg50 }}
                >
                  <span
                    className="text-[14px] font-bold"
                    style={{ color: m.ink }}
                  >
                    {m.name}
                  </span>
                  <span className="flex items-center gap-2.5 text-[12px] text-glaze-n700">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: m.dot }}
                    />
                    <span className="font-glaze-mono">{m.dot.replace(/^var\((.*)\)$/, '$1')}</span>
                    <span>{m.base}</span>
                  </span>
                  <StatusPill status={key} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Data Visualization Palettes */}
      <section className="flex flex-col gap-5">
        <SectionHeader title="图表配色" />
        <div className="flex flex-wrap gap-10 items-end">
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold">分类</span>
            <div className="flex flex-wrap gap-1.5">
              {DATAVIZ_PALETTES.categorical.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copyHex(hex, `分类色 ${i + 1}`)}
                  className="flex flex-col items-center gap-1.5 border-0 bg-transparent p-0 cursor-pointer"
                >
                  <span
                    className="w-12.5 h-12.5 rounded-[12px] hover:scale-105 transition-transform"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-[11px] text-glaze-n600">{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold">连续</span>
            <div className="flex">
              {DATAVIZ_PALETTES.sequential.map((hex, i, arr) => (
                <span
                  key={hex}
                  className="w-12.5 h-12.5"
                  style={{
                    backgroundColor: hex,
                    borderRadius:
                      i === 0
                        ? '12px 0 0 12px'
                        : i === arr.length - 1
                          ? '0 12px 12px 0'
                          : '0',
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold">发散</span>
            <div className="flex">
              {DATAVIZ_PALETTES.diverging.map((hex, i, arr) => (
                <span
                  key={hex}
                  className="w-10.5 h-12.5"
                  style={{
                    backgroundColor: hex,
                    borderRadius:
                      i === 0
                        ? '12px 0 0 12px'
                        : i === arr.length - 1
                          ? '0 12px 12px 0'
                          : '0',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typography Scale */}
      <FoundationsTypographySection />

      {/* Radii & Spacing */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col gap-5">
          <SectionHeader title="圆角" />
          <div className="flex flex-wrap gap-4 items-end">
            {RADII_TOKENS.map((r) => (
              <div key={r.label} className="flex flex-col gap-2">
                <span
                  style={{
                    width: r.size,
                    height: 'height' in r ? r.height : r.size,
                    borderRadius: r.px,
                    backgroundColor: r.bg,
                  }}
                />
                <span className="text-[12px] text-glaze-n700">
                  <b className="text-glaze-n900">
                    {'displayLabel' in r ? r.displayLabel : r.px}
                  </b>{' '}
                  {r.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <span className="text-[13px] font-bold">图标配色 · 100 底 + 700 图标</span>
            <div className="flex flex-wrap gap-2.5">
              {HUE_LIST.map((h, i) => {
                const Icon = ICON_SAMPLES[i]
                return (
                  <span
                    key={h.id}
                    className="w-9 h-9 rounded-icon flex items-center justify-center"
                    style={{ backgroundColor: h[100], color: h[700] }}
                  >
                    <Icon size={18} />
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <SectionHeader title="间距" subtitle="4 的倍数" />
          <div className="flex flex-col gap-2.5">
            {SPACING_TOKENS.map((p) => (
              <div
                key={p.v}
                className="flex items-center gap-3.5 text-[13px]"
              >
                <span className="w-7 font-bold text-right">{p.v}</span>
                <span
                  className="h-3 rounded-[3px] bg-glaze-periwinkle-500"
                  style={{ width: `${p.v * 4.5}px` }}
                />
                <span className="text-glaze-n600">{p.use}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid System Interactive Section */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-glaze-n150">
          <h2 className="m-0 font-glaze-display text-[24px] font-extrabold text-glaze-n900">
            卡片尺寸
          </h2>
          <SegmentedControl
            value={gridCols}
            onValueChange={setGridCols}
            aria-label="预览列数"
            className="bg-glaze-n100"
            options={[
              { value: '4', label: '桌面' },
              { value: '2', label: '平板' },
              { value: '1', label: '手机' },
            ]}
          />
        </div>

        {/* Spec Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-glaze-n150">
          {GRID_SPECS.map((s) => (
            <div key={s.k} className="py-5 pr-5 flex flex-col gap-1">
              <span className="text-[13px] text-glaze-n600">{s.k}</span>
              <span className="font-glaze-display text-[28px] leading-8.5 font-extrabold">
                {s.v}
              </span>
              <span className="text-[12px] text-glaze-n600">{s.n}</span>
            </div>
          ))}
        </div>

        {/* Live Responsive Preview */}
        <motion.div
          layout
          transition={{ duration: DURATION.base, ease: EASE_STANDARD }}
          className="mx-auto w-full"
          style={{
            maxWidth:
              gridCols === '1' ? '390px' : gridCols === '2' ? '680px' : '100%',
          }}
        >
          <Grid className={gridCols === '2' ? 'glaze-grid-cols-2' : gridCols === '1' ? 'glaze-grid-cols-1' : undefined}>
            <Tile size="l" tone="sky">
              <span className="font-glaze-display text-[56px] leading-14 font-extrabold">
                L
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[18px] font-bold">大 · 2 × 2</span>
                <span className="text-[14px] text-glaze-sky-700">
                  592 × 416 · 大图表、日历、地图
                </span>
              </span>
            </Tile>
            <Tile size="t" tone="lilac">
              <span className="font-glaze-display text-[48px] leading-12 font-extrabold">
                T
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[17px] font-bold">竖 · 1 × 2</span>
                <span className="text-[13px] text-glaze-lilac-700">
                  288 × 416 · 列表、排行、时间线
                </span>
              </span>
            </Tile>
            <Tile size="s" tone="mint">
              <span className="font-glaze-display text-[40px] leading-10 font-extrabold">
                S
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[16px] font-bold">小 · 1 × 1</span>
                <span className="text-[13px] text-glaze-mint-700">
                  288 × 200 · 单个指标、状态
                </span>
              </span>
            </Tile>
            <Tile size="s" tone="white">
              <span className="font-glaze-display text-[40px] leading-10 font-extrabold">
                S
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[16px] font-bold">小 · 1 × 1</span>
                <span className="text-[13px] text-glaze-n600">288 × 200</span>
              </span>
            </Tile>
            <Tile size="w" tone="peach">
              <span className="font-glaze-display text-[48px] leading-12 font-extrabold">
                W
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[17px] font-bold">宽 · 2 × 1</span>
                <span className="text-[13px] text-glaze-peach-700">
                  592 × 200 · 趋势图、多指标
                </span>
              </span>
            </Tile>
            <Tile size="w" tone="white">
              <span className="font-glaze-display text-[48px] leading-12 font-extrabold">
                W
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[17px] font-bold">宽 · 2 × 1</span>
                <span className="text-[13px] text-glaze-n600">592 × 200</span>
              </span>
            </Tile>
            <Tile
              size="f"
              tone="white"
              className="flex-row flex-wrap items-center justify-between gap-4 min-h-30 border-2 border-dashed border-glaze-n300"
            >
              <span className="flex items-baseline gap-5">
                <span className="font-glaze-display text-[48px] leading-12 font-extrabold">
                  F
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[17px] font-bold">通栏 · 4 列</span>
                  <span className="text-[13px] text-glaze-n600">
                    1200 × 内容高度 · 表格、拓扑图
                  </span>
                </span>
              </span>
            </Tile>
          </Grid>
        </motion.div>
      </section>

      {/* Motion System Section */}
      <section className="flex flex-col gap-6">
        <SectionHeader title="动效" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MOTION_TOKENS.map((m) => (
            <div
              key={m.token}
              className="flex flex-col gap-2 rounded-3xl bg-glaze-n0 p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-glaze-display text-[17px] font-extrabold text-glaze-n900">
                  {m.name}
                </span>
                <HueTag hue="periwinkle" size="sm">
                  {m.token}
                </HueTag>
              </div>
              <span className="font-glaze-mono text-[12px] font-semibold text-glaze-periwinkle-700">
                {m.spec}
              </span>
              <p className="m-0 text-[13px] leading-relaxed text-glaze-n700">
                {m.use}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Motion Playground */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between gap-3 rounded-overlay bg-glaze-n0 p-4">
            <span className="text-[12px] font-semibold text-glaze-n600">按压 · 150ms</span>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">按住试试</Button>
              <Button variant="soft" hue="mint">
                再试一个
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-overlay bg-glaze-n0 p-4">
            <span className="text-[12px] font-semibold text-glaze-n600">开关 · 200ms</span>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold">{motionSwitch ? '已开启' : '已关闭'}</span>
              <Switch hue="periwinkle" checked={motionSwitch} onCheckedChange={setMotionSwitch} />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-overlay bg-glaze-n0 p-4">
            <span className="text-[12px] font-semibold text-glaze-n600">浮层 · 150 / 120ms</span>
            <Popover>
              <PopoverTrigger render={<Button variant="secondary">打开浮层</Button>} />
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>浮层</PopoverTitle>
                  <PopoverDescription>进场 150ms，退场 120ms。</PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-overlay bg-glaze-n0 p-4">
            <span className="text-[12px] font-semibold text-glaze-n600">通知 · 360ms</span>
            <Button
              variant="soft"
              hue="sky"
              onClick={() => toast({ title: '已保存', description: '多点几次看看堆叠效果', status: 'info' })}
            >
              弹出通知
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
