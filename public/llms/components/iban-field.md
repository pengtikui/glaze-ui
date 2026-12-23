# IbanField

> International bank account number in groups of four, checked for typos.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/iban-field
```

- **Registry JSON**: `/r/iban-field.json`
- **Import Path**: `@/components/ui/iban-field`
- **Exports**: `IBAN_LENGTHS`, `getIbanCountry`, `isValidIban`, `IbanField`, `IbanFieldCountry`, `IbanFieldInput`
- **Base UI Primitive**: `@base-ui/react/input` ([Base UI Docs](https://base-ui.com/react/components/input))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`

## When to Use & Alternatives

- Paying bank accounts in Europe, the Middle East, and other IBAN regions
- Saving payout accounts for suppliers or staff abroad

| Alternative | When to Choose It Instead |
| --- | --- |
| [CreditCardField](/llms/components/credit-card-field.md) | Entering the credit card that pays |
| [Input](/llms/components/input.md) | Account numbers that are not IBANs |

## API Reference

### IBAN_LENGTHS

Inherits standard Base UI / HTML element props.

### getIbanCountry

Inherits standard Base UI / HTML element props.

### isValidIban

Inherits standard Base UI / HTML element props.

### IbanField

Extends: `Omit<React.ComponentProps<'div'>, 'id' | 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | IBAN without spaces, in capitals; empty string while blank (controlled) |
| `defaultValue?` | `string` | `''` | Initial IBAN when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: IbanFieldChangeEventDetails) => void` | — | Called on every change |
| `countries?` | `readonly string[]` | — | Accepts accounts from these countries only, such as `['DE', 'FR']` |
| `locale?` | `string` | `'zh-CN'` | Language of the country name |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `id?` | `string` | — | The id of the input |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | — |
| `readOnly?` | `boolean` | — | — |
| `required?` | `boolean` | — | — |

### IbanFieldCountry

Inherits standard Base UI / HTML element props.

### IbanFieldInput

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `IbanFieldContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `control` | `ValueInputControl` | Yes |
| `countryName` | `string \| null` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present on the input when the number is wrong or unfinished and focus has left |

## Source Code

```tsx
import * as React from 'react'
import type { Input as BaseInput } from '@base-ui/react/input'
import { Bank } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  INPUT_GROUP_CONTROL,
  InputGroup,
  InputGroupAddon,
  type InputGroupAddonProps,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'
import { FormattedControl, ValueInput, type ValueInputControl } from '@/lib/formatted-input'

/** IBAN length for every country and region in the registry */
export const IBAN_LENGTHS: Readonly<Record<string, number>> = {
  AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BI: 27, BR: 29, BY: 28,
  CH: 21, CR: 22, CY: 28, CZ: 24, DE: 22, DJ: 27, DK: 18, DO: 28, EE: 20, EG: 29, ES: 24, FI: 18,
  FK: 18, FO: 18, FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, GT: 28, HN: 28, HR: 21, HU: 28,
  IE: 22, IL: 23, IQ: 23, IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LC: 32, LI: 21, LT: 20,
  LU: 20, LV: 21, LY: 25, MC: 27, MD: 24, ME: 22, MK: 19, MN: 20, MR: 27, MT: 31, MU: 30, NI: 28,
  NL: 18, NO: 15, OM: 23, PK: 24, PL: 28, PS: 29, PT: 25, QA: 29, RO: 24, RS: 22, RU: 33, SA: 24,
  SC: 31, SD: 18, SE: 24, SI: 19, SK: 24, SM: 27, SO: 23, ST: 25, SV: 28, TL: 23, TN: 24, TR: 26,
  UA: 29, VA: 22, VG: 24, XK: 20, YE: 30,
}

export type IbanFieldChangeEventDetails = BaseInput.ChangeEventDetails

export interface IbanFieldProps
  extends Omit<React.ComponentProps<'div'>, 'id' | 'defaultValue' | 'onChange'> {
  /** IBAN without spaces, in capitals; empty string while blank (controlled) */
  value?: string
  /** Initial IBAN when uncontrolled */
  defaultValue?: string
  /** Called on every change */
  onValueChange?: (value: string, eventDetails: IbanFieldChangeEventDetails) => void
  /** Accepts accounts from these countries only, such as `['DE', 'FR']` */
  countries?: readonly string[]
  /** Language of the country name */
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

const MAX_LENGTH = 34

const parseIban = (text: string) => {
  const plain = text.normalize('NFKC').toUpperCase().replace(/^\s*IBAN/, '').replace(/[^A-Z0-9]/g, '')
  return plain.slice(0, IBAN_LENGTHS[plain.slice(0, 2)] ?? MAX_LENGTH)
}

/** Groups of four, the way IBANs are printed. */
export const formatIban = (value: string) => parseIban(value).replace(/(.{4})(?=.)/g, '$1 ')

/** Two-letter country or region code of an IBAN, or `null` while it can't be told. */
export function getIbanCountry(value: string) {
  const code = parseIban(value).slice(0, 2)
  return code in IBAN_LENGTHS ? code : null
}

/** Remainder of the whole number divided by 97, letters counted as 10–35. */
function getRemainder(iban: string) {
  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - 55),
  )
  return Array.from(digits).reduce((remainder, digit) => (remainder * 10 + Number(digit)) % 97, 0)
}

/** Right length for its country and correct check digits. */
export function isValidIban(value: string) {
  const iban = parseIban(value)
  const country = getIbanCountry(iban)
  return (
    country !== null &&
    iban.length === IBAN_LENGTHS[country] &&
    /^[A-Z]{2}\d{2}/.test(iban) &&
    getRemainder(iban) === 1
  )
}

function getError(iban: string, countries: readonly string[] | undefined) {
  const country = getIbanCountry(iban)
  if (!country) return '开头两位应是国家代码'
  if (countries && !countries.includes(country)) return '不支持这个国家的账户'
  const missing = IBAN_LENGTHS[country] - iban.length
  if (missing > 0) return `还差 ${missing} 位`
  return isValidIban(iban) ? undefined : '号码不对，请核对'
}

/** Regional indicator letters; systems without flag emoji show the two letters. */
const getFlag = (country: string) =>
  String.fromCodePoint(...Array.from(country, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65))

interface IbanFieldContextValue {
  control: ValueInputControl
  /** Country name in `locale` */
  countryName: string | null
}

const IbanFieldContext = React.createContext<IbanFieldContextValue | null>(null)

function useIbanField() {
  const context = React.useContext(IbanFieldContext)
  if (!context) throw new Error('IbanField parts must be used inside <IbanField>.')
  return context
}

/** International bank account number, checked for typos. Shows the country and the input when children is omitted. */
export function IbanField({
  value: valueProp,
  defaultValue = '',
  onValueChange,
  countries,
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
}: IbanFieldProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(() => parseIban(defaultValue))
  const value = valueProp === undefined ? uncontrolledValue : parseIban(valueProp)
  const country = getIbanCountry(value)
  const countryName =
    (country && new Intl.DisplayNames(locale, { type: 'region' }).of(country)) ?? null

  return (
    <ValueInput
      id={id}
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      value={value}
      onValueChange={(next, eventDetails) => {
        onValueChange?.(next, eventDetails)
        if (!eventDetails.isCanceled) setUncontrolledValue(next)
      }}
      getError={(iban) => getError(iban, countries)}
    >
      {(control) => (
        <IbanFieldContext.Provider value={{ control, countryName }}>
          <InputGroup
            data-slot="iban-field"
            surface={surface}
            size={size}
            className={cn('gap-2.5', className)}
            {...props}
          >
            {children ?? (
              <>
                <IbanFieldCountry />
                <IbanFieldInput />
              </>
            )}
            {control.carrier}
          </InputGroup>
        </IbanFieldContext.Provider>
      )}
    </ValueInput>
  )
}

/** Flag of the country the account belongs to; a bank icon while it is unknown. */
export function IbanFieldCountry({ className, children, ...props }: InputGroupAddonProps) {
  const { control, countryName } = useIbanField()
  const country = getIbanCountry(control.value)
  return (
    <InputGroupAddon
      data-slot="iban-field-country"
      role={countryName ? 'img' : undefined}
      aria-label={countryName ?? undefined}
      title={countryName ?? undefined}
      className={cn('min-w-5 justify-center', className)}
      {...props}
    >
      {children ??
        (country ? (
          <span aria-hidden className="text-base leading-none text-glaze-n900">
            {getFlag(country)}
          </span>
        ) : (
          <Bank size={16} aria-hidden />
        ))}
    </InputGroupAddon>
  )
}

export interface IbanFieldInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'> {}

/** Text input that groups the characters in fours while typing. */
export function IbanFieldInput({ className, ...props }: IbanFieldInputProps) {
  const { control } = useIbanField()
  return (
    <FormattedControl
      data-slot="input-group-control"
      placeholder="DE00 0000 0000 0000 0000 00"
      autoComplete="off"
      autoCapitalize="characters"
      spellCheck={false}
      className={cn(INPUT_GROUP_CONTROL, className)}
      {...props}
      control={control}
      parse={parseIban}
      format={formatIban}
    />
  )
}
```
