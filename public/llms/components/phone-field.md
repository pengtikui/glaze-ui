# PhoneField

> Phone number with a searchable country picker, grouped as you type.

- Install: `npx shadcn@latest add @glaze/phone-field`
- Import from: `@/components/ui/phone-field`
- Exports: `formatPhoneNumber`, `formatPhoneNumberIntl`, `isPossiblePhoneNumber`, `isValidPhoneNumber`, `parsePhoneNumber`, `PhoneField`, `PhoneFieldCountry`, `PhoneFieldInput`
- Built on: `@base-ui/react/combobox` ([Base UI docs](https://base-ui.com/react/components/combobox.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `react-phone-number-input`
- Registry dependencies: `@glaze/combobox`, `@glaze/controllable`, `@glaze/formatted-input`, `@glaze/input`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/phone-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/phone-field-demo.json

## Usage

```tsx
import { Field, FieldLabel } from '@/components/ui/field'
import { PhoneField } from '@/components/ui/phone-field'

export function Example() {
  return (
    <Field className="max-w-72">
      <FieldLabel>Phone number</FieldLabel>
      <PhoneField defaultValue="+12025550143" preferredCountries={['US', 'GB', 'SG', 'JP']} />
    </Field>
  )
}
```

## Examples

### Validation

A number with missing digits can’t be submitted; FieldError says why.

```tsx
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { PhoneField } from '@/components/ui/phone-field'

export function Example() {
  return (
    <form
      className="flex w-full max-w-72 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        console.log(new FormData(event.currentTarget).get('phone'))
      }}
    >
      <Field name="phone" validationMode="onBlur">
        <FieldLabel>Phone</FieldLabel>
        <PhoneField defaultValue="+1202555" required />
        <FieldError match="valueMissing">Enter a phone number</FieldError>
        <FieldError match="customError" />
      </Field>
      <Button type="submit">Save</Button>
    </form>
  )
}
```

### Limit the countries

```tsx
import { PhoneField, PhoneFieldCountry, PhoneFieldInput } from '@/components/ui/phone-field'

export function Example() {
  return (
    <PhoneField defaultCountry="SG" countries={['SG', 'MY', 'TH', 'VN', 'ID', 'PH']} className="max-w-72">
      <PhoneFieldCountry />
      <PhoneFieldInput aria-label="Delivery phone" placeholder="Delivery phone" />
    </PhoneField>
  )
}
```

### International format

The country code stays in the input; pasting a number from another country switches to it.

```tsx
import * as React from 'react'
import {
  formatPhoneNumberIntl,
  PhoneField,
  PhoneFieldCountry,
  PhoneFieldInput,
} from '@/components/ui/phone-field'

export function Example() {
  const [phone, setPhone] = React.useState('+4915123456789')

  return (
    <div className="flex w-full max-w-72 flex-col gap-2">
      <PhoneField international value={phone} onValueChange={(next) => setPhone(next)}>
        <PhoneFieldCountry />
        <PhoneFieldInput aria-label="Emergency contact" />
      </PhoneField>
      <span dir="ltr" className="px-4 text-sm text-glaze-n600 tabular-nums">{formatPhoneNumberIntl(phone) || 'Empty'}</span>
    </div>
  )
}
```

## When to Use & Alternatives

- Sign-up, delivery, and contact forms that ask for a phone number
- People from several countries, with every number stored as +86…

| Alternative | When to Choose It Instead |
| --- | --- |
| [OTPField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md) | Entering the code from a text message |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Extensions and other numbers without a country format |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / ↓` | Open the list while the country button has focus |
| `↑ / ↓` | Move through the country list |
| `Enter` | Pick a country and return to the input |
| `Esc` | Close the list |

## API Reference

### formatPhoneNumber

No props.

### formatPhoneNumberIntl

No props.

### isPossiblePhoneNumber

No props.

### isValidPhoneNumber

No props.

### parsePhoneNumber

No props.

### PhoneField

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'id' \| 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Number in international form without spaces, such as `+8613800138000`; empty string while blank (controlled) |
| `defaultValue?` | `string` | — | Initial number when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: PhoneFieldChangeEventDetails) => void` | — | Called on every change |
| `defaultCountry?` | `PhoneCountry` | `'US'` | Country or region selected at first |
| `onCountryChange?` | `(country: PhoneCountry \| undefined) => void` | — | Called when another country or region is picked, or detected from the number |
| `countries?` | `PhoneCountry[]` | — | Limits the list to these countries and regions |
| `preferredCountries?` | `PhoneCountry[]` | — | Countries and regions listed first |
| `international?` | `boolean` | — | Always writes the number with its country code, starting with `+` |
| `locale?` | `string` | `'en-US'` | Language of the country names |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `id?` | `string` | — | The id of the input |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | Disables the input and the country button |
| `readOnly?` | `boolean` | — | Shows the number without allowing changes |
| `required?` | `boolean` | — | The form cannot be submitted while empty |

### PhoneFieldCountry

Also takes the props of [ComboboxTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md).

### PhoneFieldInput

Also takes the props of [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<React.ComponentProps<'input'>, 'value' \| 'defaultValue' \| 'onChange' \| 'name' \| 'type'>`.

### Types

**`CountryOption`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `PhoneCountry` | No |
| `label` | `string` | Yes |
| `divider` | `boolean` | No |

**`PhoneFieldContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `country` | `CountrySelectProps` | Yes | — |
| `input` | `React.ReactElement<React.ComponentProps<'input'>>` | Yes | Input drawn by react-phone-number-input, which formats the digits |
| `shellRef` | `React.RefObject<HTMLDivElement \| null>` | Yes | — |
| `size` | `InputSize` | Yes | — |

- `PhoneCountry` = `Country` — Two-letter country or region code such as `CN`
- `PhoneFieldChangeEventDetails` = `BaseInput.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present on the input when the length is wrong or a Field marks it invalid |
