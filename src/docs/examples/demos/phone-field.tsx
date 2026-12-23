import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { formatPhoneNumberIntl, PhoneField, PhoneFieldCountry, PhoneFieldInput } from '@/components/ui/phone-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PhoneFieldHeroDemo() {
  return (
    <Field className="max-w-72">
      <FieldLabel>手机号</FieldLabel>
      <PhoneField defaultValue="+8613800138000" preferredCountries={['CN', 'HK', 'SG', 'JP']} />
    </Field>
  )
}

function PhoneFieldValidationDemo() {
  return (
    <form
      className="flex w-full max-w-72 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        console.log(new FormData(event.currentTarget).get('phone'))
      }}
    >
      <Field name="phone" validationMode="onBlur">
        <FieldLabel>联系电话</FieldLabel>
        <PhoneField defaultValue="+861380013" required />
        <FieldError match="valueMissing">请填写电话</FieldError>
        <FieldError match="customError" />
      </Field>
      <Button type="submit">保存</Button>
    </form>
  )
}

function PhoneFieldCountriesDemo() {
  return (
    <PhoneField defaultCountry="SG" countries={['SG', 'MY', 'TH', 'VN', 'ID', 'PH']} className="max-w-72">
      <PhoneFieldCountry />
      <PhoneFieldInput aria-label="收货电话" placeholder="收货电话" />
    </PhoneField>
  )
}

function PhoneFieldInternationalDemo() {
  const [phone, setPhone] = React.useState('+4915123456789')

  return (
    <div className="flex w-full max-w-72 flex-col gap-2">
      <PhoneField international value={phone} onValueChange={(next) => setPhone(next)}>
        <PhoneFieldCountry />
        <PhoneFieldInput aria-label="紧急联系人电话" />
      </PhoneField>
      <span className="px-4 text-sm text-glaze-n600 tabular-nums">{formatPhoneNumberIntl(phone) || '未填写'}</span>
    </div>
  )
}

export const PHONE_FIELD_DEMOS: Record<string, ComponentDemoGroup> = {
  'phone-field': {
    hero: {
      minHeight: 180,
      render: () => <PhoneFieldHeroDemo />,
      code: `import { Field, FieldLabel } from '@/components/ui/field'
import { PhoneField } from '@/components/ui/phone-field'

export function Example() {
  return (
    <Field className="max-w-72">
      <FieldLabel>手机号</FieldLabel>
      <PhoneField defaultValue="+8613800138000" preferredCountries={['CN', 'HK', 'SG', 'JP']} />
    </Field>
  )
}`,
    },
    examples: [
      {
        id: 'validation',
        title: '校验',
        description: '位数不对时不能提交，原因显示在 FieldError 里。',
        minHeight: 200,
        render: () => <PhoneFieldValidationDemo />,
        code: `import { Button } from '@/components/ui/button'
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
        <FieldLabel>联系电话</FieldLabel>
        <PhoneField defaultValue="+861380013" required />
        <FieldError match="valueMissing">请填写电话</FieldError>
        <FieldError match="customError" />
      </Field>
      <Button type="submit">保存</Button>
    </form>
  )
}`,
      },
      {
        id: 'countries',
        title: '限定国家和地区',
        minHeight: 180,
        render: () => <PhoneFieldCountriesDemo />,
        code: `import { PhoneField, PhoneFieldCountry, PhoneFieldInput } from '@/components/ui/phone-field'

export function Example() {
  return (
    <PhoneField defaultCountry="SG" countries={['SG', 'MY', 'TH', 'VN', 'ID', 'PH']} className="max-w-72">
      <PhoneFieldCountry />
      <PhoneFieldInput aria-label="收货电话" placeholder="收货电话" />
    </PhoneField>
  )
}`,
      },
      {
        id: 'international',
        title: '国际格式',
        description: '输入框里始终带国家代码，粘贴其他国家的号码会自动切换。',
        minHeight: 180,
        render: () => <PhoneFieldInternationalDemo />,
        code: `import * as React from 'react'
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
        <PhoneFieldInput aria-label="紧急联系人电话" />
      </PhoneField>
      <span className="px-4 text-sm text-glaze-n600 tabular-nums">{formatPhoneNumberIntl(phone) || '未填写'}</span>
    </div>
  )
}`,
      },
    ],
  },
}
