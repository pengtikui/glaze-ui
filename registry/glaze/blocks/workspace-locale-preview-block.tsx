import * as React from 'react'
import { CaretRightIcon, CheckIcon, HouseIcon, PackageIcon, ScooterIcon, UserIcon, WarningIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export interface WorkspaceLocalePreviewBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Heading next to the language switch */
  title?: string
  /** Texts of the screen in the language they were written in */
  source?: Record<ScreenText, string>
  /** Languages to check, each with its translation of the screen texts */
  locales?: PreviewLocale[]
  /** Longest text that fits, per field */
  limits?: Record<ScreenText, number>
  /** Edited texts by language code, shown instead of the translation; pass it with onEditsChange */
  edits?: Record<string, Record<ScreenText, string>>
  /** Edits the block starts with when it manages them itself */
  defaultEdits?: Record<string, Record<ScreenText, string>>
  /** Called with the next edits when a text is typed or a language is restored */
  onEditsChange?: (
    edits: Record<string, Record<ScreenText, string>>,
    eventDetails: WorkspaceLocalePreviewBlockChangeEventDetails,
  ) => void
  /** Called with a language's texts after an edit */
  onTextsChange?: (locale: string, texts: Record<ScreenText, string>) => void
}

export type WorkspaceLocalePreviewBlockChangeEventDetails = ChangeEventDetails<'input-change' | 'item-press'>

export type ScreenText = 'title' | 'status' | 'eta' | 'tip' | 'support' | 'action'

export interface PreviewLocale {
  /** Language tag, set as `lang` on the preview */
  code: string
  /** Name in its own language */
  name: string
  /** Writing direction of the preview and the inputs */
  direction: 'ltr' | 'rtl'
  /** Translation of each screen text */
  texts: Record<ScreenText, string>
}

const FIELDS: { key: ScreenText; label: string }[] = [
  { key: 'title', label: '页面标题' },
  { key: 'status', label: '状态' },
  { key: 'eta', label: '送达时间' },
  { key: 'tip', label: '小费' },
  { key: 'support', label: '客服入口' },
  { key: 'action', label: '主按钮' },
]

const DEFAULT_SOURCE: Record<ScreenText, string> = {
  title: '我的订单',
  status: '骑手正在路上',
  eta: '12 分钟后送达',
  tip: '给骑手小费',
  support: '联系客服',
  action: '确认收货',
}

const DEFAULT_LIMITS: Record<ScreenText, number> = { title: 16, status: 26, eta: 24, tip: 24, support: 22, action: 18 }

const DEFAULT_LOCALES: PreviewLocale[] = [
  {
    code: 'ar',
    name: 'العربية',
    direction: 'rtl',
    texts: {
      title: 'طلباتي',
      status: 'السائق في الطريق إليك',
      eta: 'يصل خلال 12 دقيقة',
      tip: 'إكرامية السائق',
      support: 'تواصل مع الدعم',
      action: 'تأكيد الاستلام',
    },
  },
  {
    code: 'de',
    name: 'Deutsch',
    direction: 'ltr',
    texts: {
      title: 'Meine Bestellungen',
      status: 'Dein Kurier ist unterwegs',
      eta: 'Ankunft in 12 Minuten',
      tip: 'Trinkgeld für den Kurier',
      support: 'Kundendienst kontaktieren',
      action: 'Empfang bestätigen',
    },
  },
  {
    code: 'ja',
    name: '日本語',
    direction: 'ltr',
    texts: {
      title: '注文履歴',
      status: '配達員が向かっています',
      eta: 'あと12分で到着',
      tip: '配達員へのチップ',
      support: 'お問い合わせ',
      action: '受け取りを確認',
    },
  },
]

export function WorkspaceLocalePreviewBlock({
  title = '多语言预览',
  source = DEFAULT_SOURCE,
  locales = DEFAULT_LOCALES,
  limits = DEFAULT_LIMITS,
  edits: editsProp,
  defaultEdits = {},
  onEditsChange,
  onTextsChange,
  className,
  ...props
}: WorkspaceLocalePreviewBlockProps) {
  const [code, setCode] = React.useState(locales[0]?.code ?? '')
  const [edits, setEdits] = useControllableState<
    Record<string, Record<ScreenText, string>>,
    WorkspaceLocalePreviewBlockChangeEventDetails
  >(editsProp, defaultEdits, onEditsChange)
  const [focused, setFocused] = React.useState<ScreenText | null>(null)
  const [large, setLarge] = React.useState(false)
  const locale = locales.find((item) => item.code === code) ?? locales[0]!
  const texts = edits[locale.code] ?? locale.texts
  const tooLong = FIELDS.filter(({ key }) => texts[key].length > limits[key]).length

  const change = (key: ScreenText, event: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...texts, [key]: event.target.value }
    if (!setEdits({ ...edits, [locale.code]: next }, createChangeEventDetails('input-change', event))) return
    onTextsChange?.(locale.code, next)
  }

  return (
    <section
      data-slot="workspace-locale-preview-block"
      className={cn('glaze-accent-coral overflow-hidden rounded-tile bg-glaze-coral-100 text-glaze-coral-900', className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8">
        <h3 className="m-0 text-2xl font-semibold tracking-tight">{title}</h3>
        <SegmentedControl
          aria-label="语言"
          className="bg-glaze-coral-300/60"
          options={locales.map((item) => ({ value: item.code, label: item.name }))}
          value={code}
          onValueChange={setCode}
        />
      </header>

      <div className="grid grid-cols-1 items-end xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex justify-center gap-4 px-4 pt-8 sm:gap-10 sm:px-8">
          {/* The source phone sits lower, as a reference next to the one being checked */}
          <Phone className="mt-14 hidden sm:block">
            <Screen texts={source} large={large} focused={focused} />
          </Phone>
          <Phone>
            <DirectionProvider direction={locale.direction}>
              <Screen texts={texts} large={large} focused={focused} dir={locale.direction} lang={locale.code} />
            </DirectionProvider>
          </Phone>
        </div>

        <div className="flex flex-col gap-4 self-stretch rounded-t-tile bg-glaze-n0 p-5 text-glaze-n900 sm:mx-8 sm:p-6 xl:mx-0 xl:mt-8 xl:mr-8">
          <div className="flex min-h-8 items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-base font-semibold">
              {locale.name}
              <span className="font-glaze-mono text-xs font-normal text-glaze-n600 uppercase">{locale.direction}</span>
            </span>
            {tooLong > 0 && (
              <span className="flex items-center gap-1.5 text-sm font-medium text-glaze-coral-700">
                <WarningIcon size={16} weight="fill" />
                {tooLong} 处过长
              </span>
            )}
          </div>
          {FIELDS.map(({ key, label }) => {
            const length = texts[key].length
            const over = length > limits[key]
            return (
              <label key={key} className="flex flex-col gap-1.5">
                <span className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">
                    <span className="font-medium text-glaze-n700">{label}</span>
                    <span className="ml-2 text-glaze-n600">{source[key]}</span>
                  </span>
                  <span className={cn('text-xs tabular-nums', over ? 'font-medium text-glaze-coral-700' : 'text-glaze-n600')}>
                    {length}/{limits[key]}
                  </span>
                </span>
                <Input
                  dir={locale.direction}
                  lang={locale.code}
                  value={texts[key]}
                  aria-invalid={over || undefined}
                  onChange={(event) => change(key, event)}
                  onFocus={() => setFocused(key)}
                  onBlur={() => setFocused(null)}
                />
              </label>
            )
          })}
          <div className="flex items-center justify-between gap-3 pt-1">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <Switch checked={large} onCheckedChange={setLarge} />
              大字号
            </label>
            <Button
              size="sm"
              variant="secondary"
              disabled={!edits[locale.code]}
              onClick={(event) => {
                const { [locale.code]: _, ...rest } = edits
                setEdits(rest, createChangeEventDetails('item-press', event))
              }}
            >
              还原译文
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Phone({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'flex w-full max-w-72 min-w-0 flex-col overflow-hidden rounded-t-tile bg-glaze-ink px-2.5 pt-2.5 shadow-glaze-modal',
        className,
      )}
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-t-overlay bg-glaze-canvas text-glaze-n900">{children}</div>
    </div>
  )
}

interface ScreenProps extends React.ComponentProps<'div'> {
  texts: Record<ScreenText, string>
  large: boolean
  focused: ScreenText | null
}

/** The app screen being translated. Logical classes (`ms`, `pe`, `text-start`) and `rtl:` flip it for right-to-left. */
function Screen({ texts, large, focused, ...props }: ScreenProps) {
  const [tip, setTip] = React.useState(4)
  const mark = (key: ScreenText) => cn('rounded-thumb', focused === key && 'ring-2 ring-glaze-accent-500 ring-offset-2 ring-offset-transparent')

  return (
    <div className="flex min-h-128 flex-1 flex-col" style={{ zoom: large ? 1.2 : 1 }} {...props}>
      <header className="flex h-14 shrink-0 items-center gap-2 px-4">
        <CaretRightIcon size={18} weight="bold" className="rotate-180 rtl:rotate-0" aria-hidden />
        <span className={cn('min-w-0 flex-1 truncate text-base font-semibold', mark('title'))}>{texts.title}</span>
      </header>
      <div className="mx-3 flex flex-col gap-4 rounded-inner bg-glaze-lemon-300 p-4 text-glaze-lemon-900">
        <span className={cn('text-xl leading-6 font-semibold', mark('status'))}>{texts.status}</span>
        <div className="relative h-8" aria-hidden>
          <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-glaze-lemon-900/15" />
          <span className="absolute start-0 top-1/2 h-1 w-3/5 -translate-y-1/2 rounded-full bg-glaze-lemon-900" />
          <span className="absolute start-1/2 flex size-8 items-center justify-center rounded-full bg-glaze-lemon-900 text-glaze-lemon-100">
            <ScooterIcon size={18} weight="fill" className="rtl:-scale-x-100" />
          </span>
          <HouseIcon size={18} weight="fill" className="absolute end-0 -top-1" />
        </div>
        <span className={cn('text-sm', mark('eta'))}>{texts.eta}</span>
      </div>
      <div className="mx-3 mt-3 flex flex-col gap-2 rounded-inner bg-glaze-n0 p-4">
        <span className="flex items-baseline justify-between gap-2 text-sm">
          <span className={cn('min-w-0 font-medium', mark('tip'))}>{texts.tip}</span>
          <span className="tabular-nums">{tip}</span>
        </span>
        <Slider min={0} max={10} value={tip} onValueChange={(value) => setTip(Number(value))} aria-label={texts.tip}>
          <SliderControl />
        </Slider>
      </div>
      <div className="mx-3 mt-3 flex items-center gap-3 rounded-inner bg-glaze-n0 p-4 text-sm font-medium">
        <span className={cn('min-w-0 flex-1 truncate', mark('support'))}>{texts.support}</span>
        <CaretRightIcon size={16} className="shrink-0 text-glaze-n500 rtl:rotate-180" aria-hidden />
      </div>
      <div className="mt-auto px-3 pb-3">
        <span className={cn('flex h-11 items-center justify-center gap-2 rounded-full! bg-glaze-inverse px-4 text-sm font-medium text-glaze-on-inverse', mark('action'))}>
          <CheckIcon size={16} weight="bold" className="shrink-0" aria-hidden />
          <span className="truncate">{texts.action}</span>
        </span>
      </div>
      <nav className="flex h-12 shrink-0 items-center justify-around bg-glaze-n0 text-glaze-n500" aria-hidden>
        <HouseIcon size={20} />
        <PackageIcon size={20} weight="fill" className="text-glaze-accent-500" />
        <UserIcon size={20} />
      </nav>
    </div>
  )
}
