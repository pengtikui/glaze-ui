import * as React from 'react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function OTPVerifyDemo() {
  const [code, setCode] = React.useState('')
  const isComplete = code.length === 6
  const isValid = code === '123456'
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={code} onValueChange={setCode}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      <div className="flex items-center gap-2 text-xs">
        {isComplete ? (
          isValid ? (
            <HueTag hue="mint" size="sm">验证通过</HueTag>
          ) : (
            <HueTag hue="coral" size="sm">验证码不正确</HueTag>
          )
        ) : (
          <span className="text-glaze-n600">测试码 123456</span>
        )}
        {code && (
          <Button size="sm" variant="ghost" onClick={() => setCode('')}>
            清空
          </Button>
        )}
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <OTPField length={6} defaultValue="482">
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
    ),
    code: `import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} defaultValue="482">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}`,
  },
  examples: [
    {
      id: 'controlled-verify',
      title: '校验结果',
      render: () => <OTPVerifyDemo />,
      code: `import * as React from 'react'
import { HueTag } from '@/components/ui/hue-tag'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  const [code, setCode] = React.useState('')
  const valid = code === '123456'
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={code} onValueChange={setCode}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      {code.length === 6 && (
        <HueTag hue={valid ? 'mint' : 'coral'} size="sm">
          {valid ? '验证通过' : '验证码不正确'}
        </HueTag>
      )}
    </div>
  )
}`,
    },
    {
      id: 'length-and-separator',
      title: '长度与分隔',
      description: 'length 和 OTPFieldInput 的数量一致；OTPFieldSeparator 放在哪里就在哪里分隔。',
      minHeight: 170,
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <OTPField length={4} defaultValue="2026">
            {Array.from({ length: 4 }, (_, i) => (
              <OTPFieldInput key={i} />
            ))}
          </OTPField>
          <OTPField length={8} defaultValue="9481">
            {Array.from({ length: 8 }, (_, i) => (
              <React.Fragment key={i}>
                {i === 4 && <OTPFieldSeparator />}
                <OTPFieldInput />
              </React.Fragment>
            ))}
          </OTPField>
        </div>
      ),
      code: `import * as React from 'react'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4}>
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={8}>
        {Array.from({ length: 8 }, (_, i) => (
          <React.Fragment key={i}>
            {i === 4 && <OTPFieldSeparator />}
            <OTPFieldInput />
          </React.Fragment>
        ))}
      </OTPField>
    </div>
  )
}`,
    },
    {
      id: 'mask-disabled',
      title: '密文与禁用',
      minHeight: 170,
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <OTPField length={4} mask defaultValue="7391">
            {Array.from({ length: 4 }, (_, i) => (
              <OTPFieldInput key={i} />
            ))}
          </OTPField>
          <OTPField length={6} disabled defaultValue="604218">
            {Array.from({ length: 6 }, (_, i) => (
              <OTPFieldInput key={i} />
            ))}
          </OTPField>
        </div>
      ),
      code: `import { OTPField, OTPFieldInput } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4} mask defaultValue="7391">
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={6} disabled defaultValue="604218">
        {Array.from({ length: 6 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
    </div>
  )
}`,
    },
    {
      id: 'white-surface',
      title: '白色底面与自定义分隔符',
      description: '放在页面背景或彩色卡片上时给 OTPField 设 surface="white"；OTPFieldSeparator 支持自定义分隔字符。',
      surface: 'canvas',
      minHeight: 140,
      render: () => (
        <OTPField length={6} surface="white" defaultValue="518">
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldSeparator>-</OTPFieldSeparator>
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldInput />
        </OTPField>
      ),
      code: `import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} surface="white" defaultValue="518">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator>-</OTPFieldSeparator>
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}`,
    },
  ],
}

export default demo
