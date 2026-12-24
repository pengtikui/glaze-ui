# PhoneField

> Phone number with a searchable country picker, grouped as you type.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/phone-field
```

- **Registry JSON**: `/r/phone-field.json`
- **Import Path**: `@/components/ui/phone-field`
- **Exports**: `formatPhoneNumber`, `formatPhoneNumberIntl`, `isPossiblePhoneNumber`, `isValidPhoneNumber`, `parsePhoneNumber`, `PhoneField`, `PhoneFieldCountry`, `PhoneFieldInput`
- **Base UI Primitive**: `@base-ui/react/combobox` ([Base UI Docs](https://base-ui.com/react/components/combobox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `react-phone-number-input`
- **Registry Dependencies**: `@glaze/combobox`, `@glaze/controllable`, `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`

## When to Use & Alternatives

- Sign-up, delivery, and contact forms that ask for a phone number
- People from several countries, with every number stored as +86…

| Alternative | When to Choose It Instead |
| --- | --- |
| [OTPField](/llms/components/otp-field.md) | Entering the code from a text message |
| [Input](/llms/components/input.md) | Extensions and other numbers without a country format |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / ↓` | Open the list while the country button has focus |
| `↑ / ↓` | Move through the country list |
| `Enter` | Pick a country and return to the input |
| `Esc` | Close the list |

## API Reference

### formatPhoneNumber

Inherits standard Base UI / HTML element props.

### formatPhoneNumberIntl

Inherits standard Base UI / HTML element props.

### isPossiblePhoneNumber

Inherits standard Base UI / HTML element props.

### isValidPhoneNumber

Inherits standard Base UI / HTML element props.

### parsePhoneNumber

Inherits standard Base UI / HTML element props.

### PhoneField

Extends: `Omit<React.ComponentProps<'div'>, 'id' | 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Number in international form without spaces, such as `+8613800138000`; empty string while blank (controlled) |
| `defaultValue?` | `string` | — | Initial number when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: PhoneFieldChangeEventDetails) => void` | — | Called on every change |
| `defaultCountry?` | `PhoneCountry` | `'CN'` | Country or region selected at first |
| `onCountryChange?` | `(country: PhoneCountry \| undefined) => void` | — | Called when another country or region is picked, or detected from the number |
| `countries?` | `PhoneCountry[]` | — | Limits the list to these countries and regions |
| `preferredCountries?` | `PhoneCountry[]` | — | Countries and regions listed first |
| `international?` | `boolean` | — | Always writes the number with its country code, starting with `+` |
| `locale?` | `string` | `'zh-CN'` | Language of the country names |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `id?` | `string` | — | The id of the input |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | — |
| `readOnly?` | `boolean` | — | — |
| `required?` | `boolean` | — | — |

### PhoneFieldCountry

Extends: `React.ComponentProps<typeof ComboboxTrigger>`

Inherits standard Base UI / HTML element props.

### PhoneFieldInput

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `CountryOption`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `PhoneCountry` | No |
| `label` | `string` | Yes |
| `divider` | `boolean` | No |

#### `PhoneFieldContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `country` | `CountrySelectProps` | Yes |
| `input` | `React.ReactElement<React.ComponentProps<'input'>>` | Yes |
| `shellRef` | `React.RefObject<HTMLDivElement \| null>` | Yes |
| `size` | `InputSize` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present on the input when the length is wrong or a Field marks it invalid |

## Source Code

```tsx
import * as React from 'react'
import PhoneInput, {
  getCountries,
  getCountryCallingCode,
  isPossiblePhoneNumber,
  type Country,
} from 'react-phone-number-input'
import type { Input as BaseInput } from '@base-ui/react/input'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretDown, Globe } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from '@/components/ui/combobox'
import {
  INPUT_GROUP_CONTROL,
  InputGroup,
  type InputGroupProps,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'
import { useMergedRefs } from '@/lib/controllable'
import { ValueInput } from '@/lib/formatted-input'

export {
  formatPhoneNumber,
  formatPhoneNumberIntl,
  isPossiblePhoneNumber,
  isValidPhoneNumber,
  parsePhoneNumber,
} from 'react-phone-number-input'

/** Two-letter country or region code such as `CN` */
export type PhoneCountry = Country

export type PhoneFieldChangeEventDetails = BaseInput.ChangeEventDetails

export interface PhoneFieldProps
  extends Omit<React.ComponentProps<'div'>, 'id' | 'defaultValue' | 'onChange'> {
  /** Number in international form without spaces, such as `+8613800138000`; empty string while blank (controlled) */
  value?: string
  /** Initial number when uncontrolled */
  defaultValue?: string
  /** Called on every change */
  onValueChange?: (value: string, eventDetails: PhoneFieldChangeEventDetails) => void
  /** Country or region selected at first */
  defaultCountry?: PhoneCountry
  /** Called when another country or region is picked, or detected from the number */
  onCountryChange?: (country: PhoneCountry | undefined) => void
  /** Limits the list to these countries and regions */
  countries?: PhoneCountry[]
  /** Countries and regions listed first */
  preferredCountries?: PhoneCountry[]
  /** Always writes the number with its country code, starting with `+` */
  international?: boolean
  /** Language of the country names */
  locale?: string
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Height: sm 32px, md 40px */
  size?: InputSize
  /** The id of the input */
  id?: string
  /** Identifies the field when a form is submitted */
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
}

/** Regional indicator letters; systems without flag emoji show the two letters. */
const getFlag = (country: PhoneCountry) =>
  String.fromCodePoint(...Array.from(country, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65))

interface CountryOption {
  value?: PhoneCountry
  label: string
  divider?: boolean
}

/** What react-phone-number-input hands to its country select */
interface CountrySelectProps {
  value?: PhoneCountry
  options: CountryOption[]
  onChange: (country?: PhoneCountry) => void
  onFocus?: React.FocusEventHandler<HTMLElement>
  onBlur?: React.FocusEventHandler<HTMLElement>
  disabled?: boolean
  readOnly?: boolean
}

interface PhoneFieldContextValue {
  country: CountrySelectProps
  /** Input drawn by react-phone-number-input, which formats the digits */
  input: React.ReactElement<React.ComponentProps<'input'>>
  shellRef: React.RefObject<HTMLDivElement | null>
  size: InputSize
}

const PhoneFieldContext = React.createContext<PhoneFieldContextValue | null>(null)

function usePhoneField() {
  const context = React.useContext(PhoneFieldContext)
  if (!context) throw new Error('PhoneField parts must be used inside <PhoneField>.')
  return context
}

interface PhoneShellProps extends InputGroupProps {
  /** Country select and input from react-phone-number-input */
  children: [React.ReactElement<CountrySelectProps>, PhoneFieldContextValue['input']]
  parts: React.ReactNode
  carrier: React.ReactElement
}

/** Shows the parts instead of the two elements that react-phone-number-input puts in its container. */
function PhoneShell({ children: [country, input], parts, carrier, size = 'md', ...props }: PhoneShellProps) {
  const shellRef = React.useRef<HTMLDivElement>(null)
  const mergedRef = useMergedRefs(shellRef, props.ref)
  return (
    <PhoneFieldContext.Provider value={{ country: country.props, input, shellRef, size }}>
      <InputGroup data-slot="phone-field" size={size} {...props} ref={mergedRef}>
        {parts ?? (
          <>
            <PhoneFieldCountry />
            <PhoneFieldInput />
          </>
        )}
        {carrier}
      </InputGroup>
    </PhoneFieldContext.Provider>
  )
}

/** Phone number, grouped the way each country writes it. Shows the country button and the input when children is omitted. */
export function PhoneField({
  value,
  defaultValue,
  onValueChange,
  defaultCountry = 'CN',
  onCountryChange,
  countries,
  preferredCountries,
  international,
  locale = 'zh-CN',
  surface = 'soft',
  size = 'md',
  id,
  name,
  disabled,
  readOnly,
  required,
  className,
  children,
  ...props
}: PhoneFieldProps) {
  const labels = React.useMemo(() => {
    const names = new Intl.DisplayNames(locale, { type: 'region' })
    return Object.fromEntries(getCountries().map((country) => [country, names.of(country) ?? country]))
  }, [locale])

  return (
    <ValueInput
      id={id}
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      getError={(number) => (isPossiblePhoneNumber(number) ? undefined : '号码位数不对')}
    >
      {({ inputProps: { ref, ...inputProps }, invalid, carrier, ...control }, state) => (
        <PhoneInput
          {...inputProps}
          // Lands on the input; the library's types say otherwise
          ref={ref as never}
          {...(invalid && { 'data-invalid': '', 'aria-invalid': true })}
          value={control.value || undefined}
          onChange={(next) => control.setValue(next ?? '')}
          disabled={state.disabled}
          readOnly={readOnly}
          defaultCountry={defaultCountry}
          onCountryChange={onCountryChange}
          countries={countries}
          countryOptionsOrder={preferredCountries && [...preferredCountries, '…']}
          international={international}
          initialValueFormat={international ? undefined : 'national'}
          addInternationalOption={false}
          labels={labels}
          locales={locale}
          containerComponent={PhoneShell}
          containerComponentProps={{
            ...props,
            parts: children,
            carrier,
            surface,
            size,
            className: cn('gap-1 pl-1.5', size === 'sm' && 'pl-1', className),
          }}
        />
      )}
    </ValueInput>
  )
}

/** Button with the flag and the country code. Opens a list to search countries and regions. */
export function PhoneFieldCountry({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ComboboxTrigger>) {
  const { country, shellRef, size } = usePhoneField()
  const { value, options, onChange, onFocus, onBlur, disabled, readOnly } = country
  const items = options.filter((option) => option.value && !option.divider)
  const selected = items.find((option) => option.value === value) ?? null

  return (
    <Combobox
      items={items}
      value={selected}
      onValueChange={(option) => onChange(option?.value)}
      itemToStringLabel={(option) =>
        option.value ? `${option.label} +${getCountryCallingCode(option.value)} ${option.value}` : option.label
      }
      isItemEqualToValue={(a, b) => a.value === b.value}
      autoHighlight
      disabled={disabled}
      readOnly={readOnly}
    >
      <ComboboxTrigger
        data-slot="phone-field-country"
        aria-label={selected ? `国家和地区：${selected.label}` : '选择国家和地区'}
        className={cn(
          'flex w-auto shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2 text-sm text-glaze-n700 transition-colors duration-150 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:cursor-not-allowed',
          size === 'sm' ? 'h-6' : 'h-7',
          className,
        )}
        {...mergeProps<typeof ComboboxTrigger>({ onFocus, onBlur }, props)}
      >
        {children ?? (
          <>
            {selected?.value ? (
              <>
                <span aria-hidden className="text-base leading-none">
                  {getFlag(selected.value)}
                </span>
                +{getCountryCallingCode(selected.value)}
              </>
            ) : (
              <Globe size={16} aria-hidden />
            )}
            <CaretDown size={12} weight="bold" aria-hidden className="text-glaze-n500" />
          </>
        )}
      </ComboboxTrigger>
      <ComboboxContent
        anchor={shellRef}
        align="start"
        finalFocus={() => shellRef.current?.querySelector<HTMLElement>('[data-slot=input-group-control]') ?? true}
        className="w-(--anchor-width) min-w-72"
      >
        <ComboboxInput
          size="sm"
          showTrigger={false}
          showClear={false}
          placeholder="搜索国家、地区或区号"
          className="mb-1.5"
        />
        <ComboboxEmpty>没有匹配的国家或地区</ComboboxEmpty>
        <ComboboxList>
          {(option: CountryOption) => (
            <ComboboxItem key={option.value} value={option}>
              <span aria-hidden className="text-base leading-none">
                {getFlag(option.value!)}
              </span>
              <span className="truncate">{option.label}</span>
              <span className="font-normal text-glaze-n600">+{getCountryCallingCode(option.value!)}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export interface PhoneFieldInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'> {}

/** Text input for the number itself. */
export function PhoneFieldInput({ className, ref, ...props }: PhoneFieldInputProps) {
  const { input } = usePhoneField()
  const mergedRef = useMergedRefs(input.props.ref, ref)
  return React.cloneElement(input, {
    placeholder: '手机号',
    autoComplete: 'tel',
    ...mergeProps<'input'>(input.props, props),
    ref: mergedRef,
    'data-slot': 'input-group-control',
    className: cn(INPUT_GROUP_CONTROL, className),
  } as React.ComponentProps<'input'>)
}
```
