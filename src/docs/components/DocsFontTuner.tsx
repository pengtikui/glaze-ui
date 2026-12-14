import * as React from 'react'
import { Check, Copy, TextAa } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/components/ui/toast'
import { FONT_ROUNDNESS_PRESETS } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'
import {
  DOCS_FONT_FEATURE_OPTIONS,
  preloadFullAlloVariable,
  useDocsFont,
} from '@/docs/lib/docs-font'

const PRESET_OPTIONS = [
  { value: String(FONT_ROUNDNESS_PRESETS.sharp), label: '利落 0' },
  { value: String(FONT_ROUNDNESS_PRESETS.friendly), label: '柔和 50' },
  { value: String(FONT_ROUNDNESS_PRESETS.round), label: '圆润 100' },
]

/**
 * Docs-site-only floating typography tuner in the top-right header.
 * Not part of the published Glaze registry.
 */
export function DocsFontTuner() {
  const toast = useToast()
  const {
    config,
    setRoundness,
    setDisplayRoundness,
    toggleFeature,
    commit,
    cssSnippet,
  } = useDocsFont()
  const [copied, setCopied] = React.useState(false)

  const presetValue =
    config.roundness === 0 || config.roundness === 50 || config.roundness === 100
      ? String(config.roundness)
      : '__custom__'

  const splitDisplay = config.displayRoundness !== null

  const handleCopy = () => {
    navigator.clipboard?.writeText(cssSnippet).catch(() => {})
    setCopied(true)
    toast({ title: '已复制字体 CSS', status: 'normal' })
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Popover onOpenChange={(open) => open && preloadFullAlloVariable()}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label="字体调节"
            title="调节 Allo 字体圆角与特性"
            onPointerEnter={preloadFullAlloVariable}
            onFocus={preloadFullAlloVariable}
            className="inline-flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-full bg-glaze-n0 text-glaze-n900 outline-none transition-colors hover:bg-glaze-n100/80 hover:text-glaze-sky-900 glaze-focus"
          >
            <TextAa size={17} weight="bold" />
          </button>
        }
      />

      <PopoverContent align="end" sideOffset={10} className="w-84 gap-4 p-4">
        {/* Header */}
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-glaze-display text-[15px] font-extrabold text-glaze-n900">
            Allo 字体
          </span>
          <span className="text-[11px] font-medium text-glaze-n500 tabular-nums">
            ROND {config.roundness}
            {splitDisplay ? ` / ${config.displayRoundness}` : ''}
          </span>
        </div>

        {/* Presets */}
        <SegmentedControl
          size="sm"
          aria-label="圆角预设"
          value={presetValue}
          onValueChange={(v) => {
            const next = Number(v)
            if (Number.isFinite(next)) setRoundness(next)
          }}
          options={PRESET_OPTIONS}
          className="w-full justify-between bg-glaze-n50 [&_[data-slot=segmented-control-item]]:flex-1 [&_[data-slot=segmented-control-item]]:px-2"
        />

        {/* Global Roundness Slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold text-glaze-n700">
              {splitDisplay ? '正文圆角' : '全局圆角'}
            </span>
            <span className="font-glaze-mono text-[11.5px] font-semibold text-glaze-n900 tabular-nums">
              {config.roundness}
            </span>
          </div>
          <Slider
            aria-label={splitDisplay ? '正文圆角' : '全局圆角'}
            min={0}
            max={100}
            step={5}
            value={config.roundness}
            onValueChange={(v) => setRoundness(Array.isArray(v) ? v[0] : v, { persist: false })}
            onValueCommitted={commit}
          >
            <SliderControl />
          </Slider>
        </div>

        {/* Separate Display Roundness */}
        <div className="flex flex-col gap-2 rounded-item bg-glaze-n25 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-glaze-n900">
              标题与数字单独圆角
            </span>
            <Switch
              size="sm"
              aria-label="标题与数字单独圆角"
              checked={splitDisplay}
              onCheckedChange={(checked) =>
                setDisplayRoundness(checked ? Math.min(100, config.roundness + 25) : null)
              }
            />
          </div>
          {splitDisplay && (
            <div className="flex flex-col gap-1 pt-0.5">
              <div className="flex items-center justify-between text-[11.5px] text-glaze-n600">
                <span>--glaze-font-display-roundness</span>
                <span className="font-glaze-mono font-semibold text-glaze-n900 tabular-nums">
                  {config.displayRoundness}
                </span>
              </div>
              <Slider
                aria-label="标题与数字圆角"
                min={0}
                max={100}
                step={5}
                hue="sky"
                value={config.displayRoundness ?? config.roundness}
                onValueChange={(v) =>
                  setDisplayRoundness(Array.isArray(v) ? v[0] : v, { persist: false })
                }
                onValueCommitted={commit}
              >
                <SliderControl />
              </Slider>
            </div>
          )}
        </div>

        {/* OpenType Features */}
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-glaze-n700">OpenType 特性</span>
          <div className="grid grid-cols-2 gap-1.5">
            {DOCS_FONT_FEATURE_OPTIONS.map((opt) => {
              const active = config.features.includes(opt.tag)
              return (
                <button
                  key={opt.tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFeature(opt.tag)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-item px-2.5 py-2 text-left transition-colors',
                    active
                      ? 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900'
                      : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900',
                    PRESS_CLASS,
                  )}
                >
                  <span className="text-[12px] font-semibold">{opt.label}</span>
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[11px] font-bold',
                      active
                        ? 'bg-glaze-periwinkle-500 text-glaze-on-accent'
                        : 'bg-glaze-n100 text-glaze-n600',
                    )}
                    style={{ fontFeatureSettings: `"${opt.tag}" 1` }}
                  >
                    {opt.sample}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Copy CSS */}
        <button
          type="button"
          onClick={handleCopy}
          className={cn(
            'inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-glaze-inverse px-3 text-[12px] font-semibold text-glaze-on-inverse transition-colors hover:bg-glaze-inverse-hover',
            PRESS_CLASS,
          )}
        >
          {copied ? <Check size={13} weight="bold" /> : <Copy size={13} weight="bold" />}
          <span>{copied ? '已复制' : '复制 CSS'}</span>
        </button>
      </PopoverContent>
    </Popover>
  )
}
