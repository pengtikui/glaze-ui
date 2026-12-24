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
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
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

const demo: ComponentDemoGroup = {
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
}

export default demo
