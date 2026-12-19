import * as React from 'react'
import { RocketLaunch, Sparkle } from '@phosphor-icons/react'
import { CircleCheckIcon } from '@/components/icons/circle-check'
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { Progress } from '@/components/ui/progress'
import { RadioGroup } from '@/components/ui/radio-group'
import { Radio } from '@/components/ui/radio'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

const TEMPLATES = [
  { value: 'saas', label: 'SaaS 后台', desc: '侧边栏、数据表格、账单设置' },
  { value: 'ai', label: 'AI 工作台', desc: '对话、推理过程、结果预览' },
  { value: 'ops', label: '运维监控', desc: '拓扑图、可用性、告警' },
]

const REGION_OPTIONS = [
  { value: 'cn-east', label: '华东 · 上海' },
  { value: 'ap-sg', label: '亚太 · 新加坡' },
  { value: 'us-west', label: '美西 · 硅谷' },
]

export function AuthOnboardingPage() {
  const toast = useToast()
  const [flow, setFlow] = React.useState<'login' | 'wizard'>('login')
  const [step, setStep] = React.useState<1 | 2 | 3>(1)
  const [workspaceName, setWorkspaceName] = React.useState('云帆设计组')
  const [region, setRegion] = React.useState('cn-east')
  const [template, setTemplate] = React.useState('saas')
  const [inviteEmails, setInviteEmails] = React.useState('chen@yunfan.io, zhou@yunfan.io')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-glaze-canvas px-4 py-10 text-glaze-n900">
      <div className="flex w-full max-w-[1040px] flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ItemIcon hue="sky" size="md" className="font-glaze-display font-bold">
              云
            </ItemIcon>
            <h1 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
              云帆科技
            </h1>
          </div>

          <SegmentedControl
            size="sm"
            value={flow}
            onValueChange={setFlow}
            options={[
              { value: 'login', label: '登录' },
              { value: 'wizard', label: '创建空间' },
            ]}
          />
        </header>

        {flow === 'login' ? (
          <AuthLoginBlock
            onSuccess={() => {
              setFlow('wizard')
              setStep(1)
            }}
          />
        ) : (
          <Tile tone="white" className="gap-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <HueTag hue="periwinkle" size="sm">
                  步骤 {step} / 3
                </HueTag>
                <h2 className="m-0 mt-2 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
                  {step === 1
                    ? '创建工作空间'
                    : step === 2
                      ? '选择模板，邀请成员'
                      : '创建完成'}
                </h2>
              </div>
              <div className="w-48">
                <Progress value={(step / 3) * 100} hue="periwinkle" size="sm" />
              </div>
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] leading-[20px] font-medium text-glaze-n700">工作空间名称</label>
                  <Input
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="团队或产品名称"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] leading-[20px] font-medium text-glaze-n700">数据存放区域</label>
                  <Select
                    items={REGION_OPTIONS}
                    value={region}
                    onValueChange={(v) => setRegion(v ?? 'cn-east')}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择" />
                    </SelectTrigger>
                    <SelectContent>
                      {REGION_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <RadioGroup
                  value={template}
                  onValueChange={(v) => setTemplate(String(v))}
                  className="grid grid-cols-1 gap-3 md:grid-cols-3"
                >
                  {TEMPLATES.map((tpl) => (
                    <label
                      key={tpl.value}
                      className="flex cursor-pointer flex-col gap-2 rounded-inner bg-glaze-n25 p-4 transition-colors hover:bg-glaze-n150"
                    >
                      <span className="inline-flex items-center gap-2.5 text-[14px] leading-[20px] font-medium text-glaze-n900 select-none">
                        <Radio value={tpl.value} />
                        {tpl.label}
                      </span>
                      <span className="pl-7 text-[12px] leading-[16px] text-glaze-n600">{tpl.desc}</span>
                    </label>
                  ))}
                </RadioGroup>

                <div className="flex flex-col gap-2">
                  <label className="text-[14px] leading-[20px] font-medium text-glaze-n700">
                    成员邮箱
                  </label>
                  <Input
                    value={inviteEmails}
                    onChange={(e) => setInviteEmails(e.target.value)}
                    placeholder="多个邮箱用逗号分隔"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center gap-4 rounded-inner bg-glaze-mint-50 p-8 text-center">
                <FeatureIcon icon={CircleCheckIcon} hue="mint" surface="none" size={44} />
                <div className="flex items-center gap-2">
                  <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-mint-900">
                    {workspaceName} 已就绪
                  </span>
                  <StatusPill status="normal" size="sm">已创建</StatusPill>
                </div>
                <p className="m-0 max-w-md text-[15px] leading-[24px] text-glaze-mint-700">
                  已套用「{TEMPLATES.find((t) => t.value === template)?.label}」模板，成员邀请已发出。
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <Button
                    variant="primary"
                    onClick={() =>
                      toast({
                        title: `已进入 ${workspaceName}`,
                        status: 'normal',
                      })
                    }
                  >
                    <RocketLaunch size={16} weight="bold" />
                    <span>进入控制台</span>
                  </Button>
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    <Sparkle size={16} weight="bold" />
                    <span>重新设置</span>
                  </Button>
                </div>
              </div>
            )}

            {step < 3 && (
              <div className="flex items-center justify-between border-t border-glaze-n150 pt-4">
                <Button
                  variant="ghost"
                  disabled={step === 1}
                  onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                >
                  上一步
                </Button>
                <Button
                  variant="primary"
                  onClick={() => setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : 3))}
                >
                  {step === 1 ? '下一步' : '完成'}
                </Button>
              </div>
            )}
          </Tile>
        )}
      </div>
    </div>
  )
}
