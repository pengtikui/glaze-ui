# CreditCardField

> Card number, expiry, and security code, with the network detected.

- Install: `npx shadcn@latest add @glaze/credit-card-field`
- Import from: `@/components/ui/credit-card-field`
- Exports: `isValidCreditCardNumber`, `parseCreditCardExpiry`, `isValidCreditCard`, `CreditCardField`, `CreditCardFieldGroup`, `CreditCardFieldNumber`, `CreditCardFieldExpiry`, `CreditCardFieldCvc`, `CreditCardBrandMark`, `CreditCardFieldBrand`
- Built on: `@base-ui/react/input` ([Base UI docs](https://base-ui.com/react/components/input.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/credit-card-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/credit-card-field-demo.json

## Usage

```tsx
import { CreditCardField } from '@/components/ui/credit-card-field'

export function Example() {
  return (
    <CreditCardField className="max-w-md" defaultValue={{ number: '4242424242424242' }} />
  )
}
```

## Examples

### Separate fields

Give each part its own Field; the caret moves on when one is complete.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  CreditCardField,
  CreditCardFieldBrand,
  CreditCardFieldCvc,
  CreditCardFieldExpiry,
  CreditCardFieldGroup,
  CreditCardFieldNumber,
  isValidCreditCard,
} from '@/components/ui/credit-card-field'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'

export function Example() {
  const [valid, setValid] = React.useState(false)

  return (
    <CreditCardField
      onValueChange={(card) => setValid(isValidCreditCard(card))}
      className="grid max-w-sm grid-cols-2 gap-4"
    >
      <Field validationMode="onBlur" className="col-span-2">
        <FieldLabel>Card number</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldNumber placeholder="1234 5678 9012 3456" />
          <CreditCardFieldBrand />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>Expiry date</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldExpiry />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>Security code</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldCvc placeholder="3 digits on the back" />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Button disabled={!valid} className="col-span-2">
        Add card
      </Button>
    </CreditCardField>
  )
}
```

### Card number only

Debit cards need no expiry or security code, so use CreditCardFieldNumber alone.

```tsx
import {
  CreditCardField,
  CreditCardFieldBrand,
  CreditCardFieldGroup,
  CreditCardFieldNumber,
} from '@/components/ui/credit-card-field'
import { Field, FieldLabel } from '@/components/ui/field'

export function Example() {
  return (
    <CreditCardField className="max-w-xs" defaultValue={{ number: '6222021234567890123' }}>
      <Field>
        <FieldLabel>Payout account</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldBrand />
          <CreditCardFieldNumber placeholder="Bank card number" name="account" />
        </CreditCardFieldGroup>
      </Field>
    </CreditCardField>
  )
}
```

### Card brands

```tsx
import { CreditCardBrandMark, type CreditCardBrand } from '@/components/ui/credit-card-field'

const BRANDS: CreditCardBrand[] = ['unionpay', 'visa', 'mastercard', 'amex', 'jcb', 'discover', 'diners']

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {BRANDS.map((brand) => (
        <CreditCardBrandMark key={brand} brand={brand} />
      ))}
    </div>
  )
}
```

## When to Use & Alternatives

- Paying with or saving a credit card
- Number, expiry, and security code in separate fields with their own labels

| Alternative | When to Choose It Instead |
| --- | --- |
| [IbanField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/iban-field.md) | The bank account that receives money, not the card that pays |
| [OTPField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md) | Entering a code or payment PIN |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Backspace` | Go back to the previous part when this one is empty |

## API Reference

### isValidCreditCardNumber

No props.

### parseCreditCardExpiry

No props.

### isValidCreditCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `number` | `string` | — | Digits only |
| `expiry` | `string` | — | Four digits, month then year: `0928` |
| `cvc` | `string` | — | Security code |

### CreditCardField

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `CreditCardValue` | — | Card number, expiry and security code (controlled) |
| `defaultValue?` | `Partial<CreditCardValue>` | — | Initial values when uncontrolled |
| `onValueChange?` | `(value: CreditCardValue, eventDetails: CreditCardFieldChangeEventDetails) => void` | — | Called on every change |
| `disabled?` | `boolean` | `false` | Disables all the card inputs |

### CreditCardFieldGroup

No props.

### CreditCardFieldNumber

Also takes the props of `BaseInput` (this page), [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<BaseInputProps, 'value' \| 'defaultValue' \| 'onValueChange' \| 'render' \| 'children' \| 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardFieldExpiry

Also takes the props of `BaseInput` (this page), [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<BaseInputProps, 'value' \| 'defaultValue' \| 'onValueChange' \| 'render' \| 'children' \| 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardFieldCvc

Also takes the props of `BaseInput` (this page), [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<BaseInputProps, 'value' \| 'defaultValue' \| 'onValueChange' \| 'render' \| 'children' \| 'style'>, Pick<React.ComponentProps<'input'>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |

### CreditCardBrandMark

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `CreditCardBrand \| null` | — | Card network; a plain card icon when `null` |

### CreditCardFieldBrand

Also takes the props of `CreditCardBrandMark` (this page). Narrowed as `Omit<CreditCardBrandMarkProps, 'brand'>`.

### Types

**`CardBrandInfo`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `CreditCardBrand` | Yes | — |
| `label` | `string` | Yes | — |
| `pattern` | `RegExp` | Yes | — |
| `lengths` | `number[]` | Yes | — |
| `groups` | `number[]` | Yes | Digits per group |
| `cvcLength` | `number` | Yes | — |
| `skipsCheckDigit` | `boolean` | No | UnionPay numbers don't all follow the check digit rule |

**`CreditCardFieldContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `CreditCardValue` | Yes |
| `brand` | `CardBrandInfo \| undefined` | Yes |
| `disabled` | `boolean` | Yes |
| `setPart` | `(part: CardPart, next: string, eventDetails: CreditCardFieldChangeEventDetails) => void` | Yes |

- `CreditCardBrand` = `\| 'visa' \| 'mastercard' \| 'amex' \| 'unionpay' \| 'jcb' \| 'discover' \| 'diners'`
- `CreditCardFieldChangeEventDetails` = `BaseInput.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-brand` | Detected network, on the brand part |
| `data-invalid` | Present on an input that is wrong or unfinished and has lost focus |
