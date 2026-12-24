import * as React from 'react'
import { LockIcon } from '@phosphor-icons/react'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { InputGroupAddon } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PasswordFieldSharedDemo() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <FieldGroup className="max-w-xs">
      <Field>
        <FieldLabel>新密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
      <Field>
        <FieldLabel>确认密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
    </FieldGroup>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Field className="max-w-xs">
        <FieldLabel>密码</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput placeholder="输入密码" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
          <PasswordFieldCapsLock />
        </PasswordField>
      </Field>
    ),
    code: `import { Field, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <Field>
      <FieldLabel>密码</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput placeholder="输入密码" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
        <PasswordFieldCapsLock />
      </PasswordField>
    </Field>
  )
}`,
  },
  examples: [
    {
      id: 'shared-visibility',
      title: '同时显示两个密码',
      description: '两个 PasswordField 共用一个 revealed；设置新密码时加 autoComplete="new-password"。',
      render: () => <PasswordFieldSharedDemo />,
      code: `import * as React from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>新密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
      <Field>
        <FieldLabel>确认密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
    </FieldGroup>
  )
}`,
    },
    {
      id: 'sizes-and-surface',
      title: '尺寸、图标与背景',
      description: 'size 和 surface 加在 PasswordFieldGroup 上，图标用 InputGroupAddon。',
      surface: 'canvas',
      minHeight: 160,
      render: () => (
        <div className="flex w-full max-w-xs flex-col gap-3">
          <PasswordField>
            <PasswordFieldGroup size="sm" surface="white">
              <PasswordFieldInput aria-label="密码" placeholder="小号" />
              <PasswordFieldToggle />
            </PasswordFieldGroup>
          </PasswordField>
          <PasswordField>
            <PasswordFieldGroup surface="white">
              <InputGroupAddon>
                <LockIcon size={16} />
              </InputGroupAddon>
              <PasswordFieldInput aria-label="密码" placeholder="默认" />
              <PasswordFieldToggle />
            </PasswordFieldGroup>
          </PasswordField>
        </div>
      ),
      code: `import { LockIcon } from '@phosphor-icons/react'
import { InputGroupAddon } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <PasswordField>
        <PasswordFieldGroup size="sm" surface="white">
          <PasswordFieldInput aria-label="密码" placeholder="小号" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
      <PasswordField>
        <PasswordFieldGroup surface="white">
          <InputGroupAddon>
            <LockIcon size={16} />
          </InputGroupAddon>
          <PasswordFieldInput aria-label="密码" placeholder="默认" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </div>
  )
}`,
    },
    {
      id: 'invalid-and-disabled',
      title: '报错与禁用',
      minHeight: 190,
      render: () => (
        <FieldGroup className="max-w-xs">
          <Field invalid>
            <FieldLabel>当前密码</FieldLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <PasswordFieldInput defaultValue="harbor" />
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FieldError match>密码不正确</FieldError>
          </Field>
          <PasswordField disabled>
            <PasswordFieldGroup>
              <PasswordFieldInput aria-label="密码" defaultValue="Harbor-7421" />
              <PasswordFieldToggle />
            </PasswordFieldGroup>
          </PasswordField>
        </FieldGroup>
      ),
      code: `import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <FieldGroup>
      <Field invalid>
        <FieldLabel>当前密码</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput defaultValue="harbor" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
        <FieldError match>密码不正确</FieldError>
      </Field>
      <PasswordField disabled>
        <PasswordFieldGroup>
          <PasswordFieldInput aria-label="密码" defaultValue="Harbor-7421" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </FieldGroup>
  )
}`,
    },
  ],
}

export default demo
