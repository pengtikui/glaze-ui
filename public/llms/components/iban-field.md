# IbanField

> International bank account number in groups of four, checked for typos.

- Install: `npx shadcn@latest add @glaze/iban-field`
- Import from: `@/components/ui/iban-field`
- Exports: `IBAN_LENGTHS`, `getIbanCountry`, `isValidIban`, `IbanField`, `IbanFieldCountry`, `IbanFieldInput`
- Built on: `@base-ui/react/input` ([Base UI docs](https://base-ui.com/react/components/input.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/iban-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/iban-field-demo.json

## Usage

```tsx
import { Field, FieldLabel } from '@/components/ui/field'
import { IbanField } from '@/components/ui/iban-field'

export function Example() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>Payout account (IBAN)</FieldLabel>
      <IbanField defaultValue="DE89370400440532013000" />
    </Field>
  )
}
```

## Examples

### Check the account

FieldError says what is wrong with the length or the check digits. Swap the two parts, or use the input alone.

```tsx
import * as React from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { IbanField, IbanFieldCountry, IbanFieldInput, isValidIban } from '@/components/ui/iban-field'

export function Example() {
  const [valid, setValid] = React.useState(false)

  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>Supplier account</FieldLabel>
      <IbanField name="iban" onValueChange={(iban) => setValid(isValidIban(iban))}>
        <IbanFieldInput placeholder="FR76 3000 6000 0112 3456 7890 189" />
        <IbanFieldCountry align="inline-end" />
      </IbanField>
      {valid && <FieldDescription>The number checks out</FieldDescription>}
      <FieldError match="customError" />
    </Field>
  )
}
```

### Limit the countries

```tsx
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { IbanField } from '@/components/ui/iban-field'

export function Example() {
  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>Euro account</FieldLabel>
      <IbanField countries={['DE', 'FR', 'NL']} defaultValue="GB29NWBK60161331926819" />
      <FieldDescription>Germany, France, Netherlands</FieldDescription>
      <FieldError match="customError" />
    </Field>
  )
}
```

## When to Use & Alternatives

- Paying bank accounts in Europe, the Middle East, and other IBAN regions
- Saving payout accounts for suppliers or staff abroad

| Alternative | When to Choose It Instead |
| --- | --- |
| [CreditCardField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md) | Entering the credit card that pays |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Account numbers that are not IBANs |

## API Reference

### IBAN_LENGTHS

No props.

### getIbanCountry

No props.

### isValidIban

No props.

### IbanField

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'id' \| 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | IBAN without spaces, in capitals; empty string while blank (controlled) |
| `defaultValue?` | `string` | `''` | Initial IBAN when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: IbanFieldChangeEventDetails) => void` | — | Called on every change |
| `countries?` | `readonly string[]` | — | Accepts accounts from these countries only, such as `['DE', 'FR']` |
| `locale?` | `string` | `'en-US'` | Language of the country name |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `id?` | `string` | — | The id of the input |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | Disables the field |
| `readOnly?` | `boolean` | — | Makes the value read-only |
| `required?` | `boolean` | — | Requires a value before the form can be submitted |

### IbanFieldCountry

No props.

### IbanFieldInput

Also takes the props of [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<React.ComponentProps<'input'>, 'value' \| 'defaultValue' \| 'onChange' \| 'name' \| 'type'>`.

### Types

**`IbanFieldContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `control` | `ValueInputControl` | Yes | — |
| `countryName` | `string \| null` | Yes | Country name in `locale` |

- `IbanFieldChangeEventDetails` = `BaseInput.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present on the input when the number is wrong or unfinished and focus has left |
