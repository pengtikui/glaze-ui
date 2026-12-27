import * as React from 'react'
import { CheckIcon, CheckCircleIcon, ClockIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import StethoscopeIcon from 'kubai-icons-react/icons/stethoscope'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import { DatePicker, DatePickerCalendar, DatePickerContent, DatePickerTrigger, DatePickerValue } from '@/components/ui/date-picker'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input, InputGroupAddon } from '@/components/ui/input'
import { PhoneField } from '@/components/ui/phone-field'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { TimeField, TimeFieldSegments } from '@/components/ui/time-field'

export interface LifeIntakeFormBlockProps extends Omit<React.ComponentProps<'form'>, 'title' | 'onSubmit'> {
  /** Form title */
  title?: string
  /** Clinic name shown under the title */
  clinic?: string
  /** Symptom options to tick */
  symptoms?: string[]
  /** Allergy options offered in the combobox */
  allergies?: string[]
  /** Chronic condition options; the last one means none of the others */
  conditions?: string[]
  /** Called with the answers when the form is submitted with every required field filled */
  onSubmit?: (answers: IntakeAnswers) => void
}

export type BodyArea = 'head' | 'chest' | 'belly' | 'arms' | 'legs'

export interface IntakeAnswers {
  name: string
  phone: string
  birthday: Date | null
  gender: string | null
  /** Body part picked on the figure */
  area: BodyArea | null
  /** Ticked entries of the `symptoms` options */
  symptoms: string[]
  /** 0 is no pain, 10 the worst */
  pain: number | null
  /** Time the symptoms started, `HH:mm` */
  since: string | null
  /** Picked entries of the `allergies` options */
  allergies: string[]
  /** Ticked entries of the `conditions` options */
  conditions: string[]
  /** Medication the patient is taking, free text */
  notes: string
}

const EMPTY: IntakeAnswers = {
  name: '',
  phone: '',
  birthday: null,
  gender: null,
  area: null,
  symptoms: [],
  pain: null,
  since: null,
  allergies: [],
  conditions: [],
  notes: '',
}

const SECTIONS: { id: string; title: string; required: (keyof IntakeAnswers)[] }[] = [
  { id: 'person', title: '个人信息', required: ['name', 'phone', 'birthday', 'gender'] },
  { id: 'symptom', title: '哪里不舒服', required: ['area', 'symptoms', 'pain', 'since'] },
  { id: 'history', title: '病史', required: ['conditions'] },
]

const AREAS: { value: BodyArea; label: string; shape: React.ReactNode }[] = [
  { value: 'head', label: '头颈', shape: <path d="M60 6a20 20 0 0 1 12 36v10H48V42A20 20 0 0 1 60 6Z" /> },
  { value: 'arms', label: '手臂', shape: <path d="M34 58q-14 3-17 20L8 130a7 7 0 0 0 14 3l12-46Zm52 0q14 3 17 20l9 52a7 7 0 0 1-14 3L86 87Z" /> },
  { value: 'chest', label: '胸背', shape: <path d="M38 56h44v44H38Z" /> },
  { value: 'belly', label: '腹部', shape: <path d="M38 104h44v34H38Z" /> },
  { value: 'legs', label: '腿脚', shape: <path d="M38 142h20l-1 88a9 9 0 0 1-18 0Zm24 0h20l-1 88a9 9 0 0 1-18 0Z" /> },
]

const DEFAULT_SYMPTOMS = ['发热', '咳嗽', '头晕', '恶心', '乏力', '麻木']
const DEFAULT_ALLERGIES = ['青霉素', '头孢', '阿司匹林', '海鲜', '花生', '花粉', '乳胶']
const DEFAULT_CONDITIONS = ['高血压', '糖尿病', '哮喘', '心脏病', '以上都没有']

const isFilled = (value: unknown) => (Array.isArray(value) ? value.length > 0 : value !== null && value !== '')

const painColor = (level: number) =>
  level <= 3
    ? 'bg-glaze-mint-300 text-glaze-mint-900'
    : level <= 6
      ? 'bg-glaze-lemon-300 text-glaze-lemon-900'
      : level <= 8
        ? 'bg-glaze-peach-300 text-glaze-peach-900'
        : 'bg-glaze-coral-300 text-glaze-coral-900'

export function LifeIntakeFormBlock({
  title = '就诊登记',
  clinic = '梧桐社区诊所',
  symptoms = DEFAULT_SYMPTOMS,
  allergies = DEFAULT_ALLERGIES,
  conditions = DEFAULT_CONDITIONS,
  onSubmit,
  className,
  ...props
}: LifeIntakeFormBlockProps) {
  const id = React.useId()
  const allergyAnchor = useComboboxAnchor()
  const [answers, setAnswers] = React.useState(EMPTY)
  const [submitted, setSubmitted] = React.useState(false)
  const [checked, setChecked] = React.useState(false)
  const set = <Key extends keyof IntakeAnswers>(key: Key, value: IntakeAnswers[Key]) =>
    setAnswers((current) => ({ ...current, [key]: value }))

  const required = SECTIONS.flatMap((section) => section.required)
  const filled = required.filter((key) => isFilled(answers[key])).length
  const missing = (key: keyof IntakeAnswers) => checked && !isFilled(answers[key])
  const validation = (key: keyof IntakeAnswers) => ({
    'aria-invalid': missing(key) || undefined,
    'aria-describedby': missing(key) ? `${id}-missing` : undefined,
  })
  const goTo = (section: string) =>
    document.getElementById(`${id}-${section}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  const label = (text: string, key: keyof IntakeAnswers) => (
    <>
      {text}
      {missing(key) && <span className="ms-2 text-xs text-glaze-coral-700">未填</span>}
    </>
  )

  return (
    <form
      data-slot="life-intake-form-block"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const gap = SECTIONS.find((section) => section.required.some((key) => !isFilled(answers[key])))
        setChecked(true)
        if (gap) {
          const form = event.currentTarget
          requestAnimationFrame(() => {
            const invalid = form.querySelector<HTMLElement>('[aria-invalid="true"]')
            const target = invalid?.matches('input:not([type=hidden]), button, [tabindex="0"]')
              ? invalid
              : invalid?.querySelector<HTMLElement>('input:not([type=hidden]), button, [tabindex="0"]')
            target?.focus({ preventScroll: true })
            target?.scrollIntoView({ block: 'center' })
          })
          return
        }
        setSubmitted(true)
        onSubmit?.(answers)
      }}
      className={cn('glaze-accent-aqua grid grid-cols-1 items-start lg:grid-cols-[17rem_minmax(0,1fr)]', className)}
      {...props}
    >
      <aside className="flex flex-col gap-6 rounded-t-tile bg-glaze-aqua-300 p-6 text-glaze-aqua-900 lg:sticky lg:top-4 lg:min-h-150 lg:rounded-tile lg:rounded-e-none">
        <div className="flex items-start justify-between gap-4 lg:flex-col">
          <FeatureIcon hue="aqua" surface="none" className="order-last size-16 lg:order-none lg:size-24">
            <StethoscopeIcon />
          </FeatureIcon>
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-3xl font-semibold tracking-tight">{title}</h2>
            <span className="text-sm">{clinic}</span>
          </div>
        </div>
        <ol className="m-0 flex list-none gap-2 p-0 lg:flex-col">
          {SECTIONS.map((section, i) => {
            const left = section.required.filter((key) => !isFilled(answers[key])).length
            return (
              <li key={section.id} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => goTo(section.id)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-control py-2 text-start text-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                >
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full tabular-nums',
                      left === 0 ? 'bg-glaze-aqua-900 text-glaze-on-inverse' : 'bg-glaze-n0/70',
                    )}
                  >
                    {left === 0 ? <CheckIcon size={16} weight="bold" aria-label="已填完" /> : i + 1}
                  </span>
                  <span className="hidden truncate sm:block">{section.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
        <span className="hidden font-glaze-display text-6xl font-bold tracking-tight tabular-nums lg:mt-auto lg:block">
          {filled}
          <span className="text-3xl text-glaze-aqua-700">/{required.length}</span>
        </span>
      </aside>

      {submitted ? (
        <div className="flex min-h-150 flex-col items-center justify-center gap-4 rounded-b-tile bg-glaze-n0 p-8 text-center lg:rounded-tile lg:rounded-s-none">
          <CheckCircleIcon size={64} weight="duotone" className="text-glaze-accent-500" aria-hidden />
          <span className="text-2xl font-semibold">登记好了，{answers.name}</span>
          <span className="text-base text-glaze-n600">请到二楼候诊区等候叫号</span>
          <Button variant="secondary" onClick={() => setSubmitted(false)}>
            修改
          </Button>
        </div>
      ) : (
        <div className="flex min-w-0 flex-col gap-12 rounded-b-tile bg-glaze-n0 p-5 sm:p-10 lg:rounded-tile lg:rounded-s-none">
          <span id={`${id}-missing`} className="sr-only" role="alert">
            {checked && required.length > filled && `还有 ${required.length - filled} 项未填`}
          </span>
          <section id={`${id}-person`} className="flex scroll-mt-6 flex-col gap-5">
            <SectionTitle number={1}>{SECTIONS[0]!.title}</SectionTitle>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel>{label('姓名', 'name')}</FieldLabel>
                <Input required {...validation('name')} value={answers.name} autoComplete="name" onChange={(event) => set('name', event.target.value)} />
              </Field>
              <Field>
                <FieldLabel>{label('手机号', 'phone')}</FieldLabel>
                <PhoneField required {...validation('phone')} value={answers.phone} onValueChange={(value) => set('phone', value)} />
              </Field>
              <Field>
                <FieldLabel id={`${id}-birthday`}>{label('出生日期', 'birthday')}</FieldLabel>
                <DatePicker value={answers.birthday} onValueChange={(value) => set('birthday', value)}>
                  <DatePickerTrigger {...validation('birthday')} aria-labelledby={`${id}-birthday ${id}-date`} className="w-full">
                    <DatePickerValue id={`${id}-date`} />
                  </DatePickerTrigger>
                  <DatePickerContent>
                    <DatePickerCalendar
                      captionLayout="dropdown"
                      defaultMonth={answers.birthday ?? new Date(1990, 0, 1)}
                      startMonth={new Date(1920, 0, 1)}
                      endMonth={new Date()}
                      disabled={{ after: new Date() }}
                    />
                  </DatePickerContent>
                </DatePicker>
              </Field>
              <div className="flex flex-col gap-2">
                <span id={`${id}-gender`} className="text-sm font-medium text-glaze-n700">
                  {label('性别', 'gender')}
                </span>
                <RadioGroup
                  aria-labelledby={`${id}-gender`}
                  aria-required
                  {...validation('gender')}
                  value={answers.gender}
                  onValueChange={(value) => set('gender', value as string)}
                  className="flex h-10 flex-row items-center gap-6"
                >
                  {['女', '男', '其他'].map((option) => (
                    <label key={option} className="flex cursor-pointer items-center gap-2 text-sm">
                      <Radio value={option} />
                      {option}
                    </label>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </section>

          <section id={`${id}-symptom`} className="flex scroll-mt-6 flex-col gap-6">
            <SectionTitle number={2}>{SECTIONS[1]!.title}</SectionTitle>
            <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-10">
              <svg viewBox="0 0 120 244" className="w-full" aria-hidden>
                {AREAS.map((area) => (
                  <g
                    key={area.value}
                    onClick={() => set('area', area.value)}
                    className={cn(
                      'cursor-pointer transition-colors',
                      answers.area === area.value ? 'fill-glaze-accent-500' : 'fill-glaze-n100 hover:fill-glaze-accent-300',
                    )}
                  >
                    {area.shape}
                  </g>
                ))}
              </svg>
              <div className="flex min-w-0 flex-col gap-6">
                <RadioGroup
                  aria-label="部位"
                  aria-required
                  {...validation('area')}
                  value={answers.area}
                  onValueChange={(value) => set('area', value as BodyArea)}
                  className="flex flex-col gap-3"
                >
                  {missing('area') && <span className="text-xs font-medium text-glaze-coral-700">选一个部位</span>}
                  {AREAS.map((area) => (
                    <label key={area.value} className="flex cursor-pointer items-center gap-2.5 text-base">
                      <Radio value={area.value} />
                      {area.label}
                    </label>
                  ))}
                </RadioGroup>
              </div>
            </div>

            <FieldSet>
              <FieldLegend>{label('症状', 'symptoms')}</FieldLegend>
              <CheckboxGroup
                aria-label="症状"
                {...validation('symptoms')}
                value={answers.symptoms}
                onValueChange={(value) => set('symptoms', value)}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {symptoms.map((symptom) => (
                  <label key={symptom} className="flex cursor-pointer items-center gap-2.5 text-sm">
                    <Checkbox value={symptom} />
                    {symptom}
                  </label>
                ))}
              </CheckboxGroup>
            </FieldSet>

            <div className="flex flex-col gap-3">
              <span id={`${id}-pain`} className="text-sm font-medium text-glaze-n700">
                {label('疼痛程度', 'pain')}
              </span>
              <div role="radiogroup" aria-required {...validation('pain')} aria-labelledby={`${id}-pain`} className="flex h-20 items-end gap-1 sm:gap-1.5">
                {Array.from({ length: 11 }, (_, level) => {
                  const on = answers.pain !== null && level <= answers.pain
                  return (
                    <button
                      key={level}
                      type="button"
                      role="radio"
                      aria-checked={answers.pain === level}
                      tabIndex={(answers.pain ?? 0) === level ? 0 : -1}
                      onClick={() => set('pain', level)}
                      onKeyDown={(event) => {
                        const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
                        const next = level + (by ?? 0)
                        if (!by || next < 0 || next > 10) return
                        event.preventDefault()
                        set('pain', next)
                        ;(event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus()
                      }}
                      className={cn(
                        'flex min-w-0 flex-1 cursor-pointer items-end justify-center rounded-item pb-1.5 text-sm font-medium tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                        on ? painColor(level) : 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100',
                      )}
                      style={{ height: `${40 + level * 6}%` }}
                    >
                      {level}
                    </button>
                  )
                })}
              </div>
              <div className="flex justify-between text-xs text-glaze-n600">
                <span>不痛</span>
                <span>最痛</span>
              </div>
            </div>

            <Field className="max-w-60">
              <FieldLabel>{label('今天几点开始的', 'since')}</FieldLabel>
              <TimeField {...validation('since')} value={answers.since} onValueChange={(value) => set('since', value)}>
                <InputGroupAddon>
                  <ClockIcon size={16} />
                </InputGroupAddon>
                <TimeFieldSegments />
              </TimeField>
            </Field>
          </section>

          <section id={`${id}-history`} className="flex scroll-mt-6 flex-col gap-5">
            <SectionTitle number={3}>{SECTIONS[2]!.title}</SectionTitle>
            <FieldSet>
              <FieldLegend>{label('慢性病', 'conditions')}</FieldLegend>
              <CheckboxGroup
                aria-label="慢性病"
                {...validation('conditions')}
                value={answers.conditions}
                onValueChange={(value) => {
                  // The last option means none of the others, so the two never go together
                  const none = conditions.at(-1)!
                  const pickedNone = value.includes(none) && !answers.conditions.includes(none)
                  set('conditions', pickedNone ? [none] : value.filter((item) => item !== none || value.length === 1))
                }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {conditions.map((condition) => (
                  <label key={condition} className="flex cursor-pointer items-center gap-2.5 text-sm">
                    <Checkbox value={condition} />
                    {condition}
                  </label>
                ))}
              </CheckboxGroup>
            </FieldSet>
            <Field>
              <FieldLabel>过敏</FieldLabel>
              <Combobox multiple items={allergies} value={answers.allergies} onValueChange={(value) => set('allergies', value)}>
                <ComboboxChips ref={allergyAnchor}>
                  <ComboboxValue>
                    {(selected: string[]) => (
                      <>
                        {selected.map((item) => (
                          <ComboboxChip key={item}>{item}</ComboboxChip>
                        ))}
                        <ComboboxChipsInput placeholder={selected.length ? '' : '没有就不填'} />
                      </>
                    )}
                  </ComboboxValue>
                </ComboboxChips>
                <ComboboxContent anchor={allergyAnchor}>
                  <ComboboxEmpty>没有匹配的选项</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
            <Field>
              <FieldLabel>正在吃的药</FieldLabel>
              <Textarea value={answers.notes} onChange={(event) => set('notes', event.target.value)} />
            </Field>
          </section>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-glaze-n600 tabular-nums" aria-live="polite">
              {filled < required.length && `还差 ${required.length - filled} 项`}
            </span>
            <Button type="submit" size="lg">
              提交登记
            </Button>
          </div>
        </div>
      )}
    </form>
  )
}

function SectionTitle({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <h3 className="m-0 flex items-baseline gap-4 text-2xl font-semibold tracking-tight">
      <span className="font-glaze-display text-4xl font-bold text-glaze-accent-300 tabular-nums">{number}</span>
      {children}
    </h3>
  )
}
