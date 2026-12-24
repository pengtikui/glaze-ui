import * as React from 'react'
import { cn } from 'cn'
import { ColorSwatchGroup } from '@/components/ui/color-swatch'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_HEX, NEUTRAL_HEX, type PastelHue } from '@/lib/tokens'

export interface SettingsAppearanceBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'defaultValue' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading of the card */
  title?: string
  /** Current settings; pass it together with onValueChange to control them */
  value?: AppearanceSettings
  /** Settings at first when the block manages them itself */
  defaultValue?: AppearanceSettings
  /** Languages offered in the language select */
  languages?: { value: string; label: string }[]
  /** Called with the next settings on every change; apply them to the app here */
  onValueChange?: (value: AppearanceSettings, eventDetails: SettingsAppearanceBlockChangeEventDetails) => void
}

export type SettingsAppearanceBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'drag' | 'keyboard'>

export interface AppearanceSettings {
  /** Light, dark, or whatever the system uses */
  theme: AppearanceTheme
  /** Accent color of controls */
  accent: PastelHue
  /** Spacing between rows and controls */
  density: 'compact' | 'default' | 'relaxed'
  /** Body font size in px */
  fontSize: number
  /** `value` of an entry in `languages` */
  language: string
  /** Whether animations are kept to a minimum */
  reduceMotion: boolean
}

export type AppearanceTheme = 'light' | 'dark' | 'system'

const DEFAULT_SETTINGS: AppearanceSettings = {
  theme: 'light',
  accent: 'periwinkle',
  density: 'default',
  fontSize: 15,
  language: 'zh-CN',
  reduceMotion: false,
}

const THEMES: { value: AppearanceTheme; label: string }[] = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '跟随系统' },
]

const DENSITIES: { value: AppearanceSettings['density']; label: string }[] = [
  { value: 'compact', label: '紧凑' },
  { value: 'default', label: '默认' },
  { value: 'relaxed', label: '宽松' },
]

const DEFAULT_LANGUAGES = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
]

const PREVIEW_GAP: Record<AppearanceSettings['density'], string> = {
  compact: 'gap-1',
  default: 'gap-1.5',
  relaxed: 'gap-2.5',
}

/** Small window drawn in fixed light or dark colors, whatever theme the page uses */
function ThemePreview({
  dark,
  accent,
  density,
  className,
}: {
  dark: boolean
  accent: PastelHue
  density: AppearanceSettings['density']
  className?: string
}) {
  const mode = dark ? 'dark' : 'light'
  const neutral = NEUTRAL_HEX[mode]
  const accentColor = HUE_HEX[mode][accent][500]
  return (
    <span className={cn('flex size-full gap-1.5 p-2 sm:gap-2 sm:p-3', className)} style={{ backgroundColor: neutral[dark ? 'canvas' : 'n100'] }}>
      <span className={cn('flex w-1/4 flex-col', PREVIEW_GAP[density])}>
        <span className="h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
        <span className="h-1.5 rounded-full" style={{ backgroundColor: neutral.n150 }} />
        <span className="h-1.5 rounded-full" style={{ backgroundColor: neutral.n150 }} />
      </span>
      <span
        className={cn('flex flex-1 flex-col rounded-thumb p-2', PREVIEW_GAP[density])}
        style={{ backgroundColor: neutral.n0 }}
      >
        <span className="h-1.5 w-3/4 rounded-full" style={{ backgroundColor: neutral.n150 }} />
        <span className="h-1.5 w-1/2 rounded-full" style={{ backgroundColor: neutral.n150 }} />
        <span
          className="mt-auto h-3 w-8 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </span>
    </span>
  )
}

export function SettingsAppearanceBlock({
  title = '外观',
  value,
  defaultValue = DEFAULT_SETTINGS,
  languages = DEFAULT_LANGUAGES,
  onValueChange,
  className,
  ...props
}: SettingsAppearanceBlockProps) {
  const [settings, setSettings] = useControllableState<AppearanceSettings, SettingsAppearanceBlockChangeEventDetails>(
    value,
    defaultValue,
    onValueChange,
  )
  const update = (
    patch: Partial<AppearanceSettings>,
    event: Event | React.SyntheticEvent,
    reason: 'item-press' | 'drag' | 'keyboard' = 'item-press',
  ) => {
    setSettings({ ...settings, ...patch }, createChangeEventDetails(reason, event))
  }

  const row = 'flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3'

  return (
    <section
      data-slot="settings-appearance-block"
      className={cn('mx-auto w-full max-w-3xl', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-5 p-6">
        <h3 className="m-0 text-lg font-semibold">{title}</h3>
        <div className="grid grid-cols-3 gap-3 sm:gap-4" role="radiogroup" aria-label="主题">
          {THEMES.map((theme) => (
            <button
              key={theme.value}
              type="button"
              role="radio"
              aria-checked={settings.theme === theme.value}
              onClick={(event) => update({ theme: theme.value }, event)}
              className="group flex cursor-pointer flex-col gap-2 text-left outline-none"
            >
              <span
                className={cn(
                  'relative block h-20 w-full sm:h-28 overflow-hidden rounded-item ring-offset-2 ring-offset-glaze-n0 group-focus-visible:ring-2 group-focus-visible:ring-glaze-accent-500',
                  settings.theme === theme.value && 'ring-2 ring-glaze-n900',
                )}
              >
                <ThemePreview dark={theme.value === 'dark'} accent={settings.accent} density={settings.density} />
                {theme.value === 'system' && (
                  <span className="absolute inset-0 [clip-path:polygon(58%_0,100%_0,100%_100%,42%_100%)]">
                    <ThemePreview dark accent={settings.accent} density={settings.density} />
                  </span>
                )}
              </span>
              <span
                className={cn('text-sm', settings.theme === theme.value ? 'font-semibold' : 'text-glaze-n600')}
              >
                {theme.label}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col divide-y divide-glaze-n50">
          <div className={row}>
            <span className="text-base font-medium">主色</span>
            <ColorSwatchGroup
              aria-label="主色"
              value={settings.accent}
              onValueChange={(accent, eventDetails) => update({ accent: accent as PastelHue }, eventDetails.event)}
            />
          </div>
          <div className={row}>
            <span className="text-base font-medium">密度</span>
            <SegmentedControl
              size="sm"
              aria-label="密度"
              options={DENSITIES}
              value={settings.density}
              onValueChange={(density, eventDetails) => update({ density }, eventDetails.event)}
            />
          </div>
          <div className={row}>
            <span className="text-base font-medium">字号</span>
            <Slider
              aria-label="字号"
              min={13}
              max={19}
              value={settings.fontSize}
              onValueChange={(next, eventDetails) =>
                update(
                  { fontSize: Array.isArray(next) ? next[0]! : (next as number) },
                  eventDetails.event,
                  eventDetails.reason === 'keyboard' ? 'keyboard' : 'drag',
                )
              }
              className="w-64 flex-row items-center gap-3"
            >
              <span className="text-xs" aria-hidden>
                文
              </span>
              <SliderControl className="flex-1">
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb />
                </SliderTrack>
              </SliderControl>
              <span className="text-xl" aria-hidden>
                文
              </span>
              <span className="w-9 text-right text-sm text-glaze-n600 tabular-nums">{settings.fontSize}px</span>
            </Slider>
          </div>
          <div className={row}>
            <span className="text-base font-medium">语言</span>
            <Select
              items={languages}
              value={settings.language}
              onValueChange={(language, eventDetails) => language && update({ language }, eventDetails.event)}
            >
              <SelectTrigger size="sm" className="w-36" aria-label="语言">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language.value} value={language.value}>
                    {language.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <label className={cn(row, 'cursor-pointer pb-0')}>
            <span className="text-base font-medium">减少动效</span>
            <Switch
              checked={settings.reduceMotion}
              onCheckedChange={(reduceMotion, eventDetails) => update({ reduceMotion }, eventDetails.event)}
            />
          </label>
        </div>
      </Tile>
    </section>
  )
}
