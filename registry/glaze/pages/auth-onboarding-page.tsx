import * as React from 'react'
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'
import { AuthOnboardingWizardBlock } from '@/components/blocks/auth-onboarding-wizard-block'
import { AuthSecurityRecoveryBlock } from '@/components/blocks/auth-security-recovery-block'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'

type AuthFlowMode = 'login' | 'onboarding' | 'security'

export function AuthOnboardingPage() {
  const toast = useToast()
  const [flow, setFlow] = React.useState<AuthFlowMode>('login')
  const [accountEmail, setAccountEmail] = React.useState('alex@yunfan.io')
  const [securityTab, setSecurityTab] = React.useState<'password' | 'passkeys'>('password')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-glaze-canvas px-4 py-8 text-glaze-n900 sm:px-6 sm:py-10">
      <div className="flex w-full max-w-312 flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ItemIcon hue="accent" size="md" className="font-glaze-display font-semibold">
              云
            </ItemIcon>
            <div className="flex items-center gap-2.5">
              <h1 className="m-0 font-glaze-display text-xl font-semibold tracking-tight text-glaze-n900">
                云帆科技
              </h1>
              <StatusPill status="normal" size="sm">
                SSO 就绪
              </StatusPill>
            </div>
          </div>

          <SegmentedControl
            size="sm"
            value={flow}
            onValueChange={setFlow}
            options={[
              { value: 'login', label: '登录' },
              { value: 'onboarding', label: '新用户引导' },
              { value: 'security', label: '安全与恢复' },
            ]}
          />
        </header>

        {flow === 'login' && (
          <AuthLoginBlock
            defaultEmail={accountEmail}
            onSuccess={({ email }) => {
              setAccountEmail(email)
              setFlow('onboarding')
            }}
            onForgotPassword={(email) => {
              if (email.trim()) setAccountEmail(email.trim())
              setSecurityTab('password')
              setFlow('security')
            }}
            onPasskeyLogin={() => {
              setSecurityTab('passkeys')
              setFlow('security')
            }}
          />
        )}

        {flow === 'onboarding' && (
          <AuthOnboardingWizardBlock
            brandName="云帆科技"
            onComplete={(payload) => {
              setAccountEmail(payload.email)
              toast({
                title: `${payload.workspaceName} 已就绪`,
                description: `已邀请 ${payload.invites.length} 位成员`,
                status: 'normal',
              })
              setSecurityTab('passkeys')
              setFlow('security')
            }}
          />
        )}

        {flow === 'security' && (
          <AuthSecurityRecoveryBlock
            key={securityTab}
            accountEmail={accountEmail}
            defaultTab={securityTab}
          />
        )}
      </div>
    </main>
  )
}
