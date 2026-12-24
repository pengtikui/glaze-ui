import * as React from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import {
  IbanField,
  IbanFieldCountry,
  IbanFieldInput,
  isValidIban,
} from '@/components/ui/iban-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function IbanFieldHeroDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>收款账户（IBAN）</FieldLabel>
      <IbanField defaultValue="DE89370400440532013000" />
    </Field>
  )
}

function IbanFieldValidationDemo() {
  const [valid, setValid] = React.useState(false)

  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>供应商账户</FieldLabel>
      <IbanField name="iban" onValueChange={(iban) => setValid(isValidIban(iban))}>
        <IbanFieldInput placeholder="FR76 3000 6000 0112 3456 7890 189" />
        <IbanFieldCountry align="inline-end" />
      </IbanField>
      {valid && <FieldDescription>账号核对无误</FieldDescription>}
      <FieldError match="customError" />
    </Field>
  )
}

function IbanFieldCountriesDemo() {
  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>欧元账户</FieldLabel>
      <IbanField countries={['DE', 'FR', 'NL']} defaultValue="GB29NWBK60161331926819" />
      <FieldDescription>德国、法国、荷兰</FieldDescription>
      <FieldError match="customError" />
    </Field>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 180,
    render: () => <IbanFieldHeroDemo />,
    code: `import { Field, FieldLabel } from '@/components/ui/field'
import { IbanField } from '@/components/ui/iban-field'

export function Example() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>收款账户（IBAN）</FieldLabel>
      <IbanField defaultValue="DE89370400440532013000" />
    </Field>
  )
}`,
  },
  examples: [
    {
      id: 'validation',
      title: '核对账号',
      description: '位数和校验位不对时 FieldError 说明原因。两个部件可以换位置，也可以只放输入框。',
      minHeight: 200,
      render: () => <IbanFieldValidationDemo />,
      code: `import * as React from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { IbanField, IbanFieldCountry, IbanFieldInput, isValidIban } from '@/components/ui/iban-field'

export function Example() {
  const [valid, setValid] = React.useState(false)

  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>供应商账户</FieldLabel>
      <IbanField name="iban" onValueChange={(iban) => setValid(isValidIban(iban))}>
        <IbanFieldInput placeholder="FR76 3000 6000 0112 3456 7890 189" />
        <IbanFieldCountry align="inline-end" />
      </IbanField>
      {valid && <FieldDescription>账号核对无误</FieldDescription>}
      <FieldError match="customError" />
    </Field>
  )
}`,
    },
    {
      id: 'countries',
      title: '限定国家',
      minHeight: 180,
      render: () => <IbanFieldCountriesDemo />,
      code: `import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { IbanField } from '@/components/ui/iban-field'

export function Example() {
  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>欧元账户</FieldLabel>
      <IbanField countries={['DE', 'FR', 'NL']} defaultValue="GB29NWBK60161331926819" />
      <FieldDescription>德国、法国、荷兰</FieldDescription>
      <FieldError match="customError" />
    </Field>
  )
}`,
    },
  ],
}

export default demo
