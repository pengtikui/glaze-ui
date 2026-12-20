import * as React from 'react'
import {
  ClockCounterClockwise,
  CreditCard,
  Key,
  Plugs,
  ShieldCheck,
  SlidersHorizontal,
  UsersThree,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { AuditLogBlock } from '@/components/blocks/audit-log-block'
import { AuthSecurityRecoveryBlock } from '@/components/blocks/auth-security-recovery-block'
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'
import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'
import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'
import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'
import { SettingsApiWebhooksBlock } from '@/components/blocks/settings-api-webhooks-block'
import { SettingsIntegrationsBlock } from '@/components/blocks/settings-integrations-block'
import { TeamMembersBlock } from '@/components/blocks/team-members-block'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'

type SectionKey = 'account' | 'team' | 'roles' | 'billing' | 'api' | 'integrations' | 'audit'

const NAV_ITEMS: {
  id: SectionKey
  label: string
  icon: React.ComponentType<{ size?: number; weight?: 'regular' | 'fill' }>
}[] = [
  { id: 'account', label: '账户与安全', icon: SlidersHorizontal },
  { id: 'team', label: '团队成员', icon: UsersThree },
  { id: 'roles', label: '角色权限', icon: ShieldCheck },
  { id: 'billing', label: '订阅与账单', icon: CreditCard },
  { id: 'api', label: 'API 与 Webhook', icon: Key },
  { id: 'integrations', label: '第三方集成', icon: Plugs },
  { id: 'audit', label: '审计日志', icon: ClockCounterClockwise },
]

export function SettingsPortalPage() {
  const [section, setSection] = React.useState<SectionKey>('account')
  const pricingRef = React.useRef<HTMLDivElement>(null)

  const handleScrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            设置
          </h1>
          <StatusPill status="normal">专业版 · 计费正常</StatusPill>
        </header>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
          <aside className="lg:sticky lg:top-6 lg:col-span-3">
            <Tile tone="white" className="min-h-0 justify-start gap-1.5 p-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                const active = section === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-3 rounded-inner border-0 px-4 py-3 text-left transition-colors',
                      active
                        ? 'bg-glaze-sky-900 text-glaze-on-inverse'
                        : 'bg-transparent text-glaze-n900 hover:bg-glaze-n25',
                    )}
                  >
                    <Icon size={18} weight={active ? 'fill' : 'regular'} />
                    <span className="min-w-0 truncate text-[14px] leading-[20px] font-semibold">
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </Tile>
          </aside>

          <main className="min-w-0 lg:col-span-9">
            {section === 'account' && (
              <div className="flex flex-col gap-6">
                <SettingsAccountBlock />
                <AuthSecurityRecoveryBlock
                  title="登录凭证与设备会话"
                  accountEmail="lin@yunfan.io"
                  defaultTab="passkeys"
                />
              </div>
            )}

            {section === 'team' && <TeamMembersBlock />}

            {section === 'roles' && <RolesPermissionsBlock />}

            {section === 'billing' && (
              <div className="flex flex-col gap-6">
                <BillingUsageBlock onUpgrade={handleScrollToPricing} />
                <div ref={pricingRef}>
                  <PricingComparisonBlock />
                </div>
              </div>
            )}

            {section === 'api' && <SettingsApiWebhooksBlock />}

            {section === 'integrations' && <SettingsIntegrationsBlock />}

            {section === 'audit' && <AuditLogBlock />}
          </main>
        </div>
      </div>
    </div>
  )
}
