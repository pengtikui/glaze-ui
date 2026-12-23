import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  CreditCardBrandMark,
  CreditCardField,
  CreditCardFieldBrand,
  CreditCardFieldCvc,
  CreditCardFieldExpiry,
  CreditCardFieldGroup,
  CreditCardFieldNumber,
  isValidCreditCard,
  type CreditCardBrand,
} from '@/components/ui/credit-card-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { IbanField, IbanFieldCountry, IbanFieldInput, isValidIban } from '@/components/ui/iban-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const BRANDS: CreditCardBrand[] = ['unionpay', 'visa', 'mastercard', 'amex', 'jcb', 'discover', 'diners']

function CreditCardFieldHeroDemo() {
  return (
    <CreditCardField className="max-w-md" defaultValue={{ number: '4242424242424242' }} />
  )
}

function CreditCardFieldFieldsDemo() {
  const [valid, setValid] = React.useState(false)

  return (
    <CreditCardField
      onValueChange={(card) => setValid(isValidCreditCard(card))}
      className="grid max-w-sm grid-cols-2 gap-4"
    >
      <Field validationMode="onBlur" className="col-span-2">
        <FieldLabel>卡号</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldNumber placeholder="1234 5678 9012 3456" />
          <CreditCardFieldBrand />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>有效期</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldExpiry />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>安全码</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldCvc placeholder="卡背面后三位" />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Button disabled={!valid} className="col-span-2">
        绑定卡片
      </Button>
    </CreditCardField>
  )
}

function CreditCardFieldNumberOnlyDemo() {
  return (
    <CreditCardField className="max-w-xs" defaultValue={{ number: '6222021234567890123' }}>
      <Field>
        <FieldLabel>收款账号</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldBrand />
          <CreditCardFieldNumber placeholder="银行卡号" name="account" />
        </CreditCardFieldGroup>
      </Field>
    </CreditCardField>
  )
}

function CreditCardFieldBrandsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {BRANDS.map((brand) => (
        <CreditCardBrandMark key={brand} brand={brand} />
      ))}
    </div>
  )
}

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

export const PAYMENT_DEMOS: Record<string, ComponentDemoGroup> = {
  'credit-card-field': {
    hero: {
      minHeight: 180,
      render: () => <CreditCardFieldHeroDemo />,
      code: `import { CreditCardField } from '@/components/ui/credit-card-field'

export function Example() {
  return (
    <CreditCardField className="max-w-md" defaultValue={{ number: '4242424242424242' }} />
  )
}`,
    },
    examples: [
      {
        id: 'fields',
        title: '分开填写',
        description: '每一项放进自己的 Field，填满后光标自动到下一项。',
        minHeight: 280,
        render: () => <CreditCardFieldFieldsDemo />,
        code: `import * as React from 'react'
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
        <FieldLabel>卡号</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldNumber placeholder="1234 5678 9012 3456" />
          <CreditCardFieldBrand />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>有效期</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldExpiry />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>安全码</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldCvc placeholder="卡背面后三位" />
        </CreditCardFieldGroup>
        <FieldError match="customError" />
      </Field>
      <Button disabled={!valid} className="col-span-2">
        绑定卡片
      </Button>
    </CreditCardField>
  )
}`,
      },
      {
        id: 'number-only',
        title: '只填卡号',
        description: '储蓄卡不需要有效期和安全码，只放 CreditCardFieldNumber。',
        minHeight: 180,
        render: () => <CreditCardFieldNumberOnlyDemo />,
        code: `import {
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
        <FieldLabel>收款账号</FieldLabel>
        <CreditCardFieldGroup>
          <CreditCardFieldBrand />
          <CreditCardFieldNumber placeholder="银行卡号" name="account" />
        </CreditCardFieldGroup>
      </Field>
    </CreditCardField>
  )
}`,
      },
      {
        id: 'brands',
        title: '卡组织标志',
        minHeight: 140,
        render: () => <CreditCardFieldBrandsDemo />,
        code: `import { CreditCardBrandMark, type CreditCardBrand } from '@/components/ui/credit-card-field'

const BRANDS: CreditCardBrand[] = ['unionpay', 'visa', 'mastercard', 'amex', 'jcb', 'discover', 'diners']

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {BRANDS.map((brand) => (
        <CreditCardBrandMark key={brand} brand={brand} />
      ))}
    </div>
  )
}`,
      },
    ],
  },
  'iban-field': {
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
  },
}
