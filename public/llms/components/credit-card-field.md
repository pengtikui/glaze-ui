# CreditCardField

> Card number, expiry, and security code, with the network detected.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/credit-card-field
```

- **Registry JSON**: `/r/credit-card-field.json`
- **Import Path**: `@/components/ui/credit-card-field`
- **Exports**: `isValidCreditCardNumber`, `parseCreditCardExpiry`, `isValidCreditCard`, `CreditCardField`, `CreditCardFieldGroup`, `CreditCardFieldNumber`, `CreditCardFieldExpiry`, `CreditCardFieldCvc`, `CreditCardBrandMark`, `CreditCardFieldBrand`
- **Base UI Primitive**: `@base-ui/react/input` ([Base UI Docs](https://base-ui.com/react/components/input))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`

## When to Use & Alternatives

- Paying with or saving a credit card
- Number, expiry, and security code in separate fields with their own labels

| Alternative | When to Choose It Instead |
| --- | --- |
| [IbanField](/llms/components/iban-field.md) | The bank account that receives money, not the card that pays |
| [OTPField](/llms/components/otp-field.md) | Entering a code or payment PIN |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Backspace` | Go back to the previous part when this one is empty |

## API Reference

### isValidCreditCardNumber

Inherits standard Base UI / HTML element props.

### parseCreditCardExpiry

Inherits standard Base UI / HTML element props.

### isValidCreditCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `number` | `string` | — | Digits only |
| `expiry` | `string` | — | Four digits, month then year: `0928` |
| `cvc` | `string` | — | Security code |

### CreditCardField

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `CreditCardValue` | — | Card number, expiry and security code (controlled) |
| `defaultValue?` | `Partial<CreditCardValue>` | — | Initial values when uncontrolled |
| `onValueChange?` | `(value: CreditCardValue, eventDetails: CreditCardFieldChangeEventDetails) => void` | — | Called on every change |
| `disabled?` | `boolean` | `false` | — |

### CreditCardFieldGroup

Inherits standard Base UI / HTML element props.

### CreditCardFieldNumber

Extends: `Omit<BaseInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'render' | 'children' | 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardFieldExpiry

Extends: `Omit<BaseInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'render' | 'children' | 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardFieldCvc

Extends: `Omit<BaseInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'render' | 'children' | 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardBrandMark

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `CreditCardBrand \| null` | — | Card network; a plain card icon when `null` |

### CreditCardFieldBrand

Extends: `Omit<CreditCardBrandMarkProps, 'brand'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `CardBrandInfo`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `CreditCardBrand` | Yes |
| `label` | `string` | Yes |
| `pattern` | `RegExp` | Yes |
| `lengths` | `number[]` | Yes |
| `groups` | `number[]` | Yes |
| `cvcLength` | `number` | Yes |
| `skipsCheckDigit` | `boolean` | No |

#### `CreditCardFieldContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `CreditCardValue` | Yes |
| `brand` | `CardBrandInfo \| undefined` | Yes |
| `disabled` | `boolean` | Yes |
| `setPart` | `(part: CardPart, next: string, eventDetails: CreditCardFieldChangeEventDetails) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-brand` | Detected network, on the brand part |
| `data-invalid` | Present on an input that is wrong or unfinished and has lost focus |

## Source Code

```tsx
import * as React from 'react'
import type { Input as BaseInput } from '@base-ui/react/input'
import { mergeProps } from '@base-ui/react/merge-props'
import { CreditCard } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  INPUT_GROUP_CONTROL,
  InputGroup,
  type InputGroupProps,
} from '@/components/ui/input'
import { FormattedInput, type FormattedInputProps } from '@/lib/formatted-input'

export type CreditCardBrand =
  | 'visa'
  | 'mastercard'
  | 'amex'
  | 'unionpay'
  | 'jcb'
  | 'discover'
  | 'diners'

export interface CreditCardValue {
  /** Digits only */
  number: string
  /** Four digits, month then year: `0928` */
  expiry: string
  /** Security code */
  cvc: string
}

export type CreditCardFieldChangeEventDetails = BaseInput.ChangeEventDetails

export interface CreditCardFieldProps extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Card number, expiry and security code (controlled) */
  value?: CreditCardValue
  /** Initial values when uncontrolled */
  defaultValue?: Partial<CreditCardValue>
  /** Called on every change */
  onValueChange?: (value: CreditCardValue, eventDetails: CreditCardFieldChangeEventDetails) => void
  disabled?: boolean
}

interface CardBrandInfo {
  id: CreditCardBrand
  label: string
  pattern: RegExp
  lengths: number[]
  /** Digits per group */
  groups: number[]
  cvcLength: number
  /** UnionPay numbers don't all follow the check digit rule */
  skipsCheckDigit?: boolean
}

const FOURS = [4, 4, 4, 4, 3]

const BRANDS: CardBrandInfo[] = [
  { id: 'visa', label: 'Visa', pattern: /^4/, lengths: [16], groups: FOURS, cvcLength: 3 },
  {
    id: 'mastercard',
    label: '万事达',
    pattern: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/,
    lengths: [16],
    groups: FOURS,
    cvcLength: 3,
  },
  { id: 'amex', label: '美国运通', pattern: /^3[47]/, lengths: [15], groups: [4, 6, 5], cvcLength: 4 },
  {
    id: 'unionpay',
    label: '银联',
    pattern: /^(62|81)/,
    lengths: [16, 17, 18, 19],
    groups: FOURS,
    cvcLength: 3,
    skipsCheckDigit: true,
  },
  { id: 'jcb', label: 'JCB', pattern: /^35(2[89]|[3-8])/, lengths: [16], groups: FOURS, cvcLength: 3 },
  {
    id: 'discover',
    label: 'Discover',
    pattern: /^(6011|64[4-9]|65)/,
    lengths: [16],
    groups: FOURS,
    cvcLength: 3,
  },
  {
    id: 'diners',
    label: '大来',
    pattern: /^(30[0-5]|3[689])/,
    lengths: [14],
    groups: [4, 6, 4],
    cvcLength: 3,
  },
]

const ANY_CARD = { lengths: [12, 13, 14, 15, 16, 17, 18, 19], groups: FOURS, cvcLength: 3 }

const findBrand = (number: string) => BRANDS.find((brand) => brand.pattern.test(number))

/** Card network from the first digits, or `null` while it can't be told. */
export const getCreditCardBrand = (number: string): CreditCardBrand | null => findBrand(number)?.id ?? null

const digitsOnly = (text: string) => text.normalize('NFKC').replace(/\D/g, '')

/** The last digit of a card number is computed from the others, which catches typos. */
function passesCheckDigit(number: string) {
  const sum = Array.from(number, Number)
    .reverse()
    .map((digit, index) => (index % 2 ? digit * 2 : digit))
    .reduce((total, digit) => total + (digit > 9 ? digit - 9 : digit), 0)
  return sum % 10 === 0
}

/** Length fits the network and the check digit is right. */
export function isValidCreditCardNumber(number: string) {
  const brand = findBrand(number)
  return (
    (brand ?? ANY_CARD).lengths.includes(number.length) &&
    (brand?.skipsCheckDigit === true || passesCheckDigit(number))
  )
}

/** Month and four-digit year of an expiry such as `0928`, or `null` while incomplete. */
export function parseCreditCardExpiry(expiry: string) {
  const month = Number(expiry.slice(0, 2))
  if (expiry.length !== 4 || month < 1 || month > 12) return null
  return { month, year: 2000 + Number(expiry.slice(2)) }
}

function getExpiryError(expiry: string) {
  const date = parseCreditCardExpiry(expiry)
  if (!date) return '有效期不对'
  const now = new Date()
  const months = (date.year - now.getFullYear()) * 12 + date.month - (now.getMonth() + 1)
  return months < 0 ? '卡片已过期' : undefined
}

/** Number, expiry and security code all check out. */
export function isValidCreditCard({ number, expiry, cvc }: CreditCardValue) {
  return (
    isValidCreditCardNumber(number) &&
    !getExpiryError(expiry) &&
    cvc.length === (findBrand(number) ?? ANY_CARD).cvcLength
  )
}

function parseExpiry(text: string) {
  const plain = text.normalize('NFKC').trim()
  // `1/28` and a lone 2–9 can only mean a one-digit month
  const digits = digitsOnly(plain.replace(/^(\d)\s*[/-]/, '0$1/').replace(/^([2-9])/, '0$1'))
  return digits.length === 6 && digits.slice(2, 4) === '20'
    ? digits.slice(0, 2) + digits.slice(4)
    : digits.slice(0, 4)
}

const formatExpiry = (expiry: string) =>
  expiry.length < 2 ? expiry : `${expiry.slice(0, 2)} / ${expiry.slice(2)}`

function formatNumber(number: string) {
  let start = 0
  return (findBrand(number) ?? ANY_CARD).groups
    .map((size) => number.slice(start, (start += size)))
    .filter(Boolean)
    .join(' ')
}

type CardPart = keyof CreditCardValue

const EMPTY_CARD: CreditCardValue = { number: '', expiry: '', cvc: '' }

interface CreditCardFieldContextValue {
  value: CreditCardValue
  brand: CardBrandInfo | undefined
  disabled: boolean
  setPart: (part: CardPart, next: string, eventDetails: CreditCardFieldChangeEventDetails) => void
}

const CreditCardFieldContext = React.createContext<CreditCardFieldContextValue | null>(null)

function useCreditCardField() {
  const context = React.useContext(CreditCardFieldContext)
  if (!context) throw new Error('CreditCardField parts must be used inside <CreditCardField>.')
  return context
}

const PART_SELECTOR = '[data-slot=credit-card-field] [data-card-part]'

/**
 * Holds the card. Put the parts in one CreditCardFieldGroup, or one group per Field.
 * Everything sits in a single row when children is omitted.
 */
export function CreditCardField({
  value: valueProp,
  defaultValue,
  onValueChange,
  disabled = false,
  className,
  children,
  ...props
}: CreditCardFieldProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState({ ...EMPTY_CARD, ...defaultValue })
  const value = valueProp ?? uncontrolledValue

  const context: CreditCardFieldContextValue = {
    value,
    brand: findBrand(value.number),
    disabled,
    setPart(part, next, eventDetails) {
      const card = { ...value, [part]: next }
      onValueChange?.(card, eventDetails)
      if (!eventDetails.isCanceled) setUncontrolledValue(card)
    },
  }

  return (
    <CreditCardFieldContext.Provider value={context}>
      <div data-slot="credit-card-field" className={cn('w-full', className)} {...props}>
        {children ?? (
          <CreditCardFieldGroup>
            <CreditCardFieldBrand />
            <CreditCardFieldNumber />
            <CreditCardFieldExpiry className="w-20 flex-none" />
            <CreditCardFieldCvc className="w-14 flex-none" />
          </CreditCardFieldGroup>
        )}
      </div>
    </CreditCardFieldContext.Provider>
  )
}

/** Input shell around one or more parts. */
export function CreditCardFieldGroup({ className, ...props }: InputGroupProps) {
  return <InputGroup data-slot="credit-card-field-group" className={cn('gap-2.5', className)} {...props} />
}

export interface CreditCardFieldPartProps
  extends Omit<
    FormattedInputProps,
    'value' | 'defaultValue' | 'onValueChange' | 'parse' | 'format' | 'getError' | 'part'
  > {}

interface CardPartInputProps extends CreditCardFieldPartProps {
  part: CardPart
  parse: FormattedInputProps['parse']
  format: FormattedInputProps['format']
  getError: FormattedInputProps['getError']
  isComplete: (value: string) => boolean
}

function CardPartInput({
  part,
  parse,
  format,
  getError,
  isComplete,
  disabled,
  className,
  ...props
}: CardPartInputProps) {
  const card = useCreditCardField()
  const value = card.value[part]

  /** Goes to the part before (-1) or after (1), if there is one. */
  function focusSibling(input: Element, step: 1 | -1) {
    const root = input.closest('[data-slot=credit-card-field]')
    const parts = Array.from(root?.querySelectorAll<HTMLInputElement>(PART_SELECTOR) ?? [])
    parts[parts.indexOf(input as HTMLInputElement) + step]?.focus()
  }

  return (
    <FormattedInput
      data-slot="input-group-control"
      data-card-part={part}
      inputMode="numeric"
      {...(mergeProps<typeof BaseInput>(
        {
          onKeyDown(event) {
            if (event.key !== 'Backspace' || value !== '') return
            event.preventDefault()
            focusSibling(event.currentTarget, -1)
          },
        },
        props,
      ) as typeof props)}
      parse={parse}
      format={format}
      getError={getError}
      value={value}
      onValueChange={(next, eventDetails) => {
        card.setPart(part, next, eventDetails)
        const input = document.activeElement
        // Typing and pasting move on; deleting back to a complete value doesn't
        if (input?.getAttribute('data-card-part') === part && next.length >= value.length && isComplete(next)) {
          focusSibling(input, 1)
        }
      }}
      disabled={disabled ?? card.disabled}
      className={cn(INPUT_GROUP_CONTROL, className)}
    />
  )
}

/** Card number, grouped the way it is printed on the card. */
export function CreditCardFieldNumber(props: CreditCardFieldPartProps) {
  return (
    <CardPartInput
      part="number"
      aria-label="卡号"
      placeholder="卡号"
      autoComplete="cc-number"
      {...props}
      parse={(text) => {
        const digits = digitsOnly(text)
        return digits.slice(0, (findBrand(digits) ?? ANY_CARD).lengths.at(-1))
      }}
      format={formatNumber}
      getError={(number) => (isValidCreditCardNumber(number) ? undefined : '卡号不对')}
      isComplete={(number) => {
        const lengths = (findBrand(number) ?? ANY_CARD).lengths
        return number.length === lengths.at(-1) && isValidCreditCardNumber(number)
      }}
    />
  )
}

/** Expiry month and year. */
export function CreditCardFieldExpiry({ className, ...props }: CreditCardFieldPartProps) {
  return (
    <CardPartInput
      part="expiry"
      aria-label="有效期"
      placeholder="月 / 年"
      autoComplete="cc-exp"
      {...props}
      className={cn('min-w-16', className)}
      parse={parseExpiry}
      format={formatExpiry}
      getError={getExpiryError}
      isComplete={(expiry) => expiry.length === 4 && !getExpiryError(expiry)}
    />
  )
}

/** Security code; four digits for American Express, three for the others. */
export function CreditCardFieldCvc({ className, ...props }: CreditCardFieldPartProps) {
  const { brand } = useCreditCardField()
  const length = (brand ?? ANY_CARD).cvcLength
  return (
    <CardPartInput
      part="cvc"
      aria-label="安全码"
      placeholder="安全码"
      autoComplete="cc-csc"
      {...props}
      className={cn('min-w-12', className)}
      parse={(text) => digitsOnly(text).slice(0, length)}
      format={(cvc) => cvc}
      getError={(cvc) => (cvc.length === length ? undefined : `安全码是 ${length} 位数字`)}
      isComplete={(cvc) => cvc.length === length}
    />
  )
}

export interface CreditCardBrandMarkProps extends React.ComponentProps<'span'> {
  /** Card network; a plain card icon when `null` */
  brand: CreditCardBrand | null
}

/** Small badge for a card network. */
export function CreditCardBrandMark({ brand, className, ...props }: CreditCardBrandMarkProps) {
  const info = BRANDS.find(({ id }) => id === brand)
  return (
    <span
      data-slot="credit-card-brand-mark"
      data-brand={brand ?? undefined}
      role="img"
      aria-label={info?.label ?? '银行卡'}
      className={cn(
        'inline-flex h-5 w-8 shrink-0 items-center justify-center overflow-hidden rounded-thumb',
        brand ? 'light bg-glaze-n0 ring-1 ring-glaze-n100 ring-inset' : 'text-glaze-n500',
        className,
      )}
      {...props}
    >
      {brand ? (
        <svg viewBox="0 0 32 20" aria-hidden className="size-full">
          {BRAND_MARKS[brand]}
        </svg>
      ) : (
        <CreditCard size={20} aria-hidden />
      )}
    </span>
  )
}

const markText = (text: string, color: string, size = 8) => (
  <text
    x="16"
    y={10 + size * 0.36}
    textAnchor="middle"
    fontSize={size}
    fontWeight="800"
    fontStyle="italic"
    fill={color}
  >
    {text}
  </text>
)

const slantedBars = (colors: string[]) =>
  colors.map((color, index) => (
    <path key={color} d={`M${8.5 + index * 5.5} 4h5l-2 12h-5z`} fill={color} />
  ))

const BRAND_MARKS: Record<CreditCardBrand, React.ReactNode> = {
  visa: markText('VISA', 'var(--glaze-periwinkle-900)', 9),
  mastercard: (
    <>
      <circle cx="12.5" cy="10" r="6" fill="var(--glaze-coral-500)" />
      <circle cx="19.5" cy="10" r="6" fill="var(--glaze-lemon-500)" fillOpacity="0.85" />
    </>
  ),
  amex: (
    <>
      <rect width="32" height="20" fill="var(--glaze-sky-500)" />
      {markText('AMEX', 'var(--glaze-on-accent)', 8)}
    </>
  ),
  unionpay: slantedBars(['var(--glaze-coral-500)', 'var(--glaze-periwinkle-500)', 'var(--glaze-aqua-500)']),
  jcb: ['var(--glaze-periwinkle-500)', 'var(--glaze-coral-500)', 'var(--glaze-mint-500)'].map((color, index) => (
    <rect key={color} x={7.5 + index * 6} y="4" width="5" height="12" rx="2" fill={color} />
  )),
  discover: (
    <>
      <path d="M32 8v12H8c12-1 20-5 24-12z" fill="var(--glaze-peach-500)" />
      {markText('DISC', 'var(--glaze-n900)', 7.5)}
    </>
  ),
  diners: (
    <>
      <circle cx="16" cy="10" r="6.5" fill="var(--glaze-periwinkle-700)" />
      <path d="M14 5.5v9a4.6 4.6 0 0 1 0-9zM18 5.5v9a4.6 4.6 0 0 0 0-9z" fill="var(--glaze-n0)" />
    </>
  ),
}

/** Badge of the network the number belongs to. */
export function CreditCardFieldBrand(props: Omit<CreditCardBrandMarkProps, 'brand'>) {
  const { brand } = useCreditCardField()
  return <CreditCardBrandMark data-slot="credit-card-field-brand" brand={brand?.id ?? null} {...props} />
}
```
