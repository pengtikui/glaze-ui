import * as React from 'react'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import FlagOffIcon from 'kubai-icons-react/icons/flag-off'
import { EmptyState, EmptyStateIcon, EmptyStateTitle } from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type OpsFeatureFlagsBlockChangeEventDetails = ChangeEventDetails<
  'input-change' | 'track-press' | 'drag' | 'keyboard' | 'none'
>

export interface OpsFeatureFlagsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the list */
  title?: string
  /** Flags in the list; pass it together with onFlagsChange to control the list */
  flags?: FeatureFlagItem[]
  /** Flags the block starts with when it manages the list itself */
  defaultFlags?: FeatureFlagItem[]
  /** Called with the next list when a flag is turned on or off, or its rollout changes */
  onFlagsChange?: (flags: FeatureFlagItem[], eventDetails: OpsFeatureFlagsBlockChangeEventDetails) => void
  /** Environments the flags are set for */
  environments?: { value: string; label: string }[]
  /** Called when a flag is turned on or off, or its rollout changes */
  onFlagChange?: (id: string, environment: string, setting: FeatureFlagSetting) => void
}

export interface FeatureFlagItem {
  id: string
  /** Name shown in the list */
  name: string
  /** Key used in code */
  flagKey: string
  tag?: { label: string; hue: Hue }
  /** Who changed it last and when */
  updated: string
  /** Setting per environment value */
  settings: Record<string, FeatureFlagSetting>
}

export interface FeatureFlagSetting {
  enabled: boolean
  /** Share of users who get the feature, 0–100 */
  rollout: number
}

const DEFAULT_ENVIRONMENTS = [
  { value: 'production', label: '生产' },
  { value: 'staging', label: '预发' },
  { value: 'development', label: '开发' },
]

const everywhere = (production: FeatureFlagSetting): Record<string, FeatureFlagSetting> => ({
  production,
  staging: { enabled: true, rollout: 100 },
  development: { enabled: true, rollout: 100 },
})

const DEFAULT_FLAGS: FeatureFlagItem[] = [
  { id: 'f1', name: '新版结账', flagKey: 'checkout_v2', tag: { label: '实验', hue: 'lilac' }, updated: '林知夏 · 2 小时前', settings: everywhere({ enabled: true, rollout: 25 }) },
  { id: 'f2', name: '语义搜索', flagKey: 'semantic_search', tag: { label: '灰度', hue: 'sky' }, updated: '陈一帆 · 昨天', settings: everywhere({ enabled: true, rollout: 60 }) },
  { id: 'f3', name: '暂停短信发送', flagKey: 'sms_kill_switch', tag: { label: '应急', hue: 'coral' }, updated: '周明哲 · 9 月 30 日', settings: { production: { enabled: false, rollout: 100 }, staging: { enabled: false, rollout: 100 }, development: { enabled: true, rollout: 100 } } },
  { id: 'f4', name: '深色模式', flagKey: 'dark_mode', updated: '许清禾 · 9 月 18 日', settings: everywhere({ enabled: true, rollout: 100 }) },
  { id: 'f5', name: '多币种结算', flagKey: 'multi_currency', updated: '陆思远 · 9 月 12 日', settings: { ...everywhere({ enabled: false, rollout: 10 }), staging: { enabled: false, rollout: 50 } } },
]

export function OpsFeatureFlagsBlock({
  title = '功能开关',
  flags: flagsProp,
  defaultFlags = DEFAULT_FLAGS,
  environments = DEFAULT_ENVIRONMENTS,
  onFlagsChange,
  onFlagChange,
  className,
  ...props
}: OpsFeatureFlagsBlockProps) {
  const [items, setItems] = useControllableState<FeatureFlagItem[], OpsFeatureFlagsBlockChangeEventDetails>(
    flagsProp,
    defaultFlags,
    onFlagsChange,
  )
  const [environment, setEnvironment] = React.useState(environments[0]?.value ?? '')
  const [query, setQuery] = React.useState('')

  const keyword = query.trim().toLowerCase()
  const visible = items.filter((item) => `${item.name} ${item.flagKey}`.toLowerCase().includes(keyword))

  const change = (
    flag: FeatureFlagItem,
    patch: Partial<FeatureFlagSetting>,
    source: Pick<OpsFeatureFlagsBlockChangeEventDetails, 'reason' | 'event'>,
  ) => {
    const setting = { ...flag.settings[environment]!, ...patch }
    const next = items.map((item) =>
      item.id === flag.id ? { ...item, settings: { ...item.settings, [environment]: setting } } : item,
    )
    if (!setItems(next, createChangeEventDetails(source.reason, source.event))) return
    onFlagChange?.(flag.id, environment, setting)
  }

  return (
    <section data-slot="ops-feature-flags-block" className={cn('flex flex-col', className)} {...props}>
      <Tile className="min-w-0 gap-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="m-0 mr-auto text-lg font-semibold">{title}</h3>
          <SegmentedControl
            size="sm"
            options={environments}
            value={environment}
            onValueChange={setEnvironment}
            aria-label="环境"
          />
          <InputGroup size="sm" className="w-full sm:w-52">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="搜索开关"
              placeholder="名称或键名"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </InputGroup>
        </div>

        <ul className="m-0 flex list-none flex-col divide-y divide-glaze-n50 p-0">
          {visible.map((flag) => {
            const setting = flag.settings[environment] ?? { enabled: false, rollout: 0 }
            return (
              <li
                key={flag.id}
                className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-4 last:pb-0 md:grid-cols-[1fr_16rem_auto]"
              >
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-base font-semibold">{flag.name}</span>
                    {flag.tag && (
                      <HueTag hue={flag.tag.hue} size="xs">
                        {flag.tag.label}
                      </HueTag>
                    )}
                  </span>
                  <span className="truncate text-sm text-glaze-n600">
                    <span className="font-glaze-mono">{flag.flagKey}</span> · {flag.updated}
                  </span>
                </div>
                <Slider
                  aria-label={`${flag.name} 放量`}
                  value={setting.rollout}
                  onValueChange={(value, eventDetails) =>
                    change(flag, { rollout: Array.isArray(value) ? value[0]! : (value as number) }, eventDetails)
                  }
                  step={5}
                  disabled={!setting.enabled}
                  className="order-last col-span-2 flex-row items-center gap-3 md:order-none md:col-span-1"
                >
                  <SliderControl className="flex-1">
                    <SliderTrack>
                      <SliderIndicator />
                      <SliderThumb />
                    </SliderTrack>
                  </SliderControl>
                  <span className="w-11 text-right text-sm font-medium tabular-nums">{setting.rollout}%</span>
                </Slider>
                <Switch
                  aria-label={flag.name}
                  checked={setting.enabled}
                  onCheckedChange={(enabled, eventDetails) => change(flag, { enabled }, eventDetails)}
                />
              </li>
            )
          })}
        </ul>
        {visible.length === 0 && (
          <EmptyState size="sm">
            <EmptyStateIcon><FlagOffIcon /></EmptyStateIcon>
            <EmptyStateTitle>没有匹配的开关</EmptyStateTitle>
          </EmptyState>
        )}
      </Tile>
    </section>
  )
}
