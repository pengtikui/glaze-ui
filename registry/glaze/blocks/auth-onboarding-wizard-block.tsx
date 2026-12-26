import * as React from 'react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BuildingsIcon,
  CheckCircleIcon,
  EnvelopeSimpleIcon,
  KeyIcon,
  LockKeyIcon,
  PlusIcon,
  RocketLaunchIcon,
  SparkleIcon,
  TrashIcon,
  UserIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export interface AuthOnboardingWizardBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status summary) */
  subtitle?: string
  /** Brand name */
  brandName?: string
  /** Initial step index (0–3) */
  defaultStep?: number
  /** Values the account and workspace fields start with */
  defaultValues?: OnboardingValues
  /** Data storage regions offered in the workspace step */
  regions?: OnboardingRegion[]
  /** Members to invite; pass it together with onInvitesChange to control the list */
  invites?: OnboardingInvite[]
  /** Members the invite list starts with when the block manages it itself */
  defaultInvites?: OnboardingInvite[]
  /** Called with the next list when a member is added or removed */
  onInvitesChange?: (
    invites: OnboardingInvite[],
    eventDetails: AuthOnboardingWizardBlockChangeEventDetails,
  ) => void
  /** Workspace ID shown in the last step; a sample ID is made up when omitted */
  workspaceId?: string
  /** Setup token shown masked in the last step and copied in full */
  activationToken?: string
  /** Called when the step changes */
  onStepChange?: (step: number) => void
  /** Called when the wizard finishes and the workspace is activated */
  onComplete?: (payload: OnboardingCompletePayload) => void
}

export type AuthOnboardingWizardBlockChangeEventDetails = ChangeEventDetails<
  'item-press' | 'keyboard'
>

export type OnboardingTeamSize = '1-10' | '11-50' | '51-200' | '200+'
export type OnboardingRole = 'admin' | 'editor' | 'viewer'

export interface OnboardingInvite {
  /** Unique member ID */
  id: string
  /** Member name or short name */
  name: string
  /** Member email */
  email: string
  /** Assigned role */
  role: OnboardingRole
  /** Avatar hue */
  hue: Hue
}

export interface OnboardingValues {
  /** Account name */
  fullName: string
  /** Sign-up email */
  email: string
  /** Sign-in password */
  password: string
  /** Workspace name */
  workspaceName: string
  /** Team size */
  teamSize: OnboardingTeamSize
  /** `value` of the chosen data storage region */
  region: string
}

export interface OnboardingRegion {
  /** Identifier reported as `region` in the payload */
  value: string
  /** Name shown in the picker */
  label: string
}

export interface OnboardingCompletePayload {
  /** Account name */
  fullName: string
  /** Sign-up email */
  email: string
  /** Sign-in password */
  password: string
  /** Workspace name */
  workspaceName: string
  /** Team size */
  teamSize: OnboardingTeamSize
  /** Data storage region */
  region: string
  /** Invited members */
  invites: OnboardingInvite[]
  /** ID of the activated workspace */
  workspaceId: string
  /** Whether two-step verification is enabled */
  enforceMfa: boolean
  /** Whether sample projects are imported */
  seedSample: boolean
}

const DEFAULT_INVITES: OnboardingInvite[] = [
  { id: 'inv-1', name: '林知夏', email: 'lin.zhixia@xinglan.io', role: 'admin', hue: 'periwinkle' },
  { id: 'inv-2', name: '周明轩', email: 'zhou.mx@xinglan.io', role: 'editor', hue: 'mint' },
  { id: 'inv-3', name: '苏念安', email: 'su.na@xinglan.io', role: 'viewer', hue: 'sky' },
]

const STEP_LABELS = ['创建账号', '工作区配置', '邀请成员', '激活凭证'] as const

const ROLE_LABELS: Record<OnboardingRole, { label: string; hue: Hue }> = {
  admin: { label: '管理员', hue: 'periwinkle' },
  editor: { label: '编辑者', hue: 'mint' },
  viewer: { label: '查看者', hue: 'sky' },
}

const TEAM_SIZE_LABELS: Record<OnboardingTeamSize, string> = {
  '1-10': '1–10 人',
  '11-50': '11–50 人',
  '51-200': '51–200 人',
  '200+': '200 人以上',
}

const DEFAULT_REGIONS: OnboardingRegion[] = [
  { value: 'cn-east', label: '华东 · 上海' },
  { value: 'cn-north', label: '华北 · 北京' },
  { value: 'ap-sg', label: '新加坡' },
]

const DEFAULT_VALUES: OnboardingValues = {
  fullName: '陈星河',
  email: 'chen.xh@xinglan.io',
  password: 'Xinglan@2026',
  workspaceName: '星澜产品研发中心',
  teamSize: '11-50',
  region: 'cn-east',
}

const DEFAULT_ACTIVATION_TOKEN = 'xl_live_9f3c7e2a4b81d056e2c4a9'

const INVITE_HUES: Hue[] = ['periwinkle', 'mint', 'sky', 'peach', 'lilac', 'aqua']

export function AuthOnboardingWizardBlock({
  title = '创建工作区',
  subtitle,
  brandName = '星澜协作',
  defaultStep = 0,
  defaultValues = DEFAULT_VALUES,
  regions = DEFAULT_REGIONS,
  invites: invitesProp,
  defaultInvites = DEFAULT_INVITES,
  onInvitesChange,
  workspaceId: workspaceIdProp,
  activationToken = DEFAULT_ACTIVATION_TOKEN,
  onStepChange,
  onComplete,
  className,
  ...props
}: AuthOnboardingWizardBlockProps) {
  const toast = useToast()
  const fieldId = React.useId()
  const [step, setStep] = React.useState(() => Math.min(3, Math.max(0, defaultStep)))
  const [completed, setCompleted] = React.useState(false)

  // Step 1: Account
  const [fullName, setFullName] = React.useState(defaultValues.fullName)
  const [email, setEmail] = React.useState(defaultValues.email)
  const [password, setPassword] = React.useState(defaultValues.password)
  const [agreeTerms, setAgreeTerms] = React.useState(true)

  // Step 2: Workspace
  const [workspaceName, setWorkspaceName] = React.useState(defaultValues.workspaceName)
  const [teamSize, setTeamSize] = React.useState<OnboardingTeamSize>(defaultValues.teamSize)
  const [region, setRegion] = React.useState(defaultValues.region)

  // Step 3: Invites
  const [invites, setInvites] = useControllableState<
    OnboardingInvite[],
    AuthOnboardingWizardBlockChangeEventDetails
  >(invitesProp, defaultInvites, onInvitesChange)
  const [inviteEmail, setInviteEmail] = React.useState('')
  const [inviteRole, setInviteRole] = React.useState<OnboardingRole>('editor')

  // Step 4: Activation
  const [enforceMfa, setEnforceMfa] = React.useState(true)
  const [seedSample, setSeedSample] = React.useState(true)

  const sampleWorkspaceId = React.useMemo(() => {
    const slug = workspaceName.trim().slice(0, 2) || 'XL'
    return `ws_${slug.length}${teamSize.replace(/\D/g, '').slice(0, 2) || '10'}_89f2a4`
  }, [workspaceName, teamSize])
  const workspaceId = workspaceIdProp ?? sampleWorkspaceId

  const goToStep = (next: number) => {
    const clamped = Math.min(3, Math.max(0, next))
    setStep(clamped)
    onStepChange?.(clamped)
  }

  const handleNext = () => {
    if (step === 0) {
      if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast({ title: '请填写完整的姓名与企业邮箱', status: 'warning' })
        return
      }
      if (password.length < 8) {
        toast({ title: '密码至少需要 8 位字符', status: 'warning' })
        return
      }
      if (!agreeTerms) {
        toast({ title: '请先勾选同意服务协议', status: 'warning' })
        return
      }
    }
    if (step === 1 && !workspaceName.trim()) {
      toast({ title: '请输入工作区名称', status: 'warning' })
      return
    }
    goToStep(step + 1)
  }

  const handleAddInvite = (eventDetails: AuthOnboardingWizardBlockChangeEventDetails) => {
    const cleaned = inviteEmail.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      toast({ title: '请输入有效的成员邮箱', status: 'warning' })
      return
    }
    if (invites.some((item) => item.email.toLowerCase() === cleaned)) {
      toast({ title: '该邮箱已在邀请列表中', status: 'info' })
      return
    }
    const prefix = cleaned.split('@')[0] ?? '成员'
    const nextItem: OnboardingInvite = {
      id: `inv-${Date.now()}`,
      name: prefix.slice(0, 8),
      email: cleaned,
      role: inviteRole,
      hue: INVITE_HUES[invites.length % INVITE_HUES.length] ?? 'sky',
    }
    if (!setInvites([...invites, nextItem], eventDetails)) return
    setInviteEmail('')
    toast({ title: '已加入待邀请列表', description: cleaned, status: 'normal' })
  }

  const handleRemoveInvite = (id: string, event: React.MouseEvent) => {
    setInvites(
      invites.filter((item) => item.id !== id),
      createChangeEventDetails('item-press', event),
    )
  }

  const handleComplete = () => {
    setCompleted(true)
    const payload: OnboardingCompletePayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      workspaceName: workspaceName.trim(),
      teamSize,
      region,
      invites,
      workspaceId,
      enforceMfa,
      seedSample,
    }
    toast({
      title: '工作区已激活',
      description: `${payload.workspaceName} · 已发送 ${invites.length} 封邀请`,
      status: 'normal',
    })
    onComplete?.(payload)
  }

  const regionLabel = regions.find((r) => r.value === region)?.label ?? region

  return (
    <section
      data-slot="auth-onboarding-wizard-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <StatusPill status={completed ? 'normal' : 'info'} size="sm">
            {completed ? '已激活' : `第 ${step + 1} / ${STEP_LABELS.length} 步`}
          </StatusPill>
          {completed && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCompleted(false)
                goToStep(0)
              }}
            >
              重新配置
            </Button>
          )}
        </div>
      </div>

      <Tile size="f" tone="white" className="min-h-0 p-5">
        <Stepper value={completed ? STEP_LABELS.length : step} hue="periwinkle">
          {STEP_LABELS.map((label, idx) => (
            <StepperItem key={label} value={idx}>
              <StepperSeparator />
              <StepperIndicator />
              <StepperContent>
                <StepperTitle>{label}</StepperTitle>
                <StepperSummary>
                  {idx === 0 && email}
                  {idx === 1 && `${workspaceName} · ${TEAM_SIZE_LABELS[teamSize]}`}
                  {idx === 2 && `${invites.length} 位成员`}
                  {idx === 3 && workspaceId}
                </StepperSummary>
              </StepperContent>
            </StepperItem>
          ))}
        </Stepper>
      </Tile>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile
          size="f"
          tone="sky-dark"
          className="min-h-0 justify-between gap-6 p-7 lg:col-span-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-glaze-display text-base font-semibold text-glaze-n0">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-icon bg-glaze-n0/15">
                <SparkleIcon size={16} weight="fill" />
              </span>
              {brandName}
            </span>
            <HueTag hue="aqua" size="xs">
              {regionLabel}
            </HueTag>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-xs font-medium text-glaze-n0/65">工作区预览</div>
            <div className="font-glaze-display text-2xl leading-tight font-semibold text-glaze-n0">
              {workspaceName || '未命名工作区'}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-glaze-n0/75">
              <span>{fullName || '创建人'}</span>
              <span>·</span>
              <span>{TEAM_SIZE_LABELS[teamSize]}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-inner bg-glaze-n0/10 p-4">
            <div className="flex items-center justify-between text-xs text-glaze-n0/75">
              <span>首批协作成员</span>
              <span className="font-glaze-mono font-semibold tabular-nums">
                {invites.length} 人
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {invites.slice(0, 5).map((member) => (
                <Avatar key={member.id} hue={member.hue} size="sm">
                  <AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback>
                </Avatar>
              ))}
              {invites.length === 0 && (
                <span className="text-xs text-glaze-n0/60">暂未添加成员</span>
              )}
            </div>
          </div>
        </Tile>

        <Tile
          size="f"
          tone="white"
          className="min-h-0 justify-between gap-6 p-7 lg:col-span-8"
        >
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                  创建管理员账号
                </h3>
                <HueTag hue="periwinkle" size="xs">
                  步骤 1
                </HueTag>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-glaze-n900">姓名</span>
                  <InputGroup>
                    <InputGroupAddon>
                      <UserIcon size={16} />
                    </InputGroupAddon>
                    <InputGroupInput
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="输入姓名"
                    />
                  </InputGroup>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-glaze-n900">企业邮箱</span>
                  <InputGroup>
                    <InputGroupAddon>
                      <EnvelopeSimpleIcon size={16} />
                    </InputGroupAddon>
                    <InputGroupInput
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                    />
                  </InputGroup>
                </label>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${fieldId}-password`}
                  className="text-sm font-semibold text-glaze-n900"
                >
                  登录密码
                </label>
                <PasswordField id={`${fieldId}-password`}>
                  <PasswordFieldGroup>
                    <InputGroupAddon>
                      <LockKeyIcon size={16} />
                    </InputGroupAddon>
                    <PasswordFieldInput
                      autoComplete="new-password"
                      value={password}
                      onValueChange={setPassword}
                      placeholder="至少 8 位字母与数字组合"
                    />
                    <PasswordFieldToggle />
                  </PasswordFieldGroup>
                  <PasswordFieldCapsLock />
                </PasswordField>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-glaze-n700 select-none">
                <Checkbox checked={agreeTerms} onCheckedChange={setAgreeTerms} />
                已阅读并同意服务条款与隐私政策
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h3 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                  工作区与团队规模
                </h3>
                <HueTag hue="sky" size="xs">
                  步骤 2
                </HueTag>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-glaze-n900">工作区名称</span>
                <InputGroup>
                  <InputGroupAddon>
                    <BuildingsIcon size={16} />
                  </InputGroupAddon>
                  <InputGroupInput
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="输入团队或公司名称"
                  />
                </InputGroup>
              </label>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-glaze-n900">团队规模</span>
                <SegmentedControl<OnboardingTeamSize>
                  value={teamSize}
                  onValueChange={setTeamSize}
                  options={[
                    { value: '1-10', label: '1–10 人' },
                    { value: '11-50', label: '11–50 人' },
                    { value: '51-200', label: '51–200 人' },
                    { value: '200+', label: '200+ 人' },
                  ]}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-glaze-n900">数据驻留区域</span>
                <SegmentedControl
                  value={region}
                  onValueChange={setRegion}
                  options={regions}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UsersThreeIcon size={18} weight="duotone" className="text-glaze-periwinkle-700" />
                  <h3 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                    邀请协作成员
                  </h3>
                </div>
                <HueTag hue="mint" size="xs">
                  {invites.length} 人待发送
                </HueTag>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <Input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddInvite(createChangeEventDetails('keyboard', e))
                    }
                  }}
                  placeholder="同事邮箱，如 wang@xinglan.io"
                  className="flex-1"
                />
                <SegmentedControl<OnboardingRole>
                  size="sm"
                  value={inviteRole}
                  onValueChange={setInviteRole}
                  options={[
                    { value: 'admin', label: '管理员' },
                    { value: 'editor', label: '编辑' },
                    { value: 'viewer', label: '只读' },
                  ]}
                />
                <Button
                  variant="secondary"
                  size="md"
                  onClick={(event) => handleAddInvite(createChangeEventDetails('item-press', event))}
                >
                  <PlusIcon size={15} weight="bold" />
                  <span>添加</span>
                </Button>
              </div>

              <div className="flex max-h-56 flex-col gap-2 overflow-y-auto">
                {invites.map((member) => {
                  const roleMeta = ROLE_LABELS[member.role]
                  return (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-3 rounded-control bg-glaze-n25 px-3.5 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar hue={member.hue} size="sm">
                          <AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-glaze-n900">
                            {member.name}
                          </div>
                          <div className="truncate font-glaze-mono text-xs text-glaze-n600">
                            {member.email}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <HueTag hue={roleMeta.hue} size="xs">
                          {roleMeta.label}
                        </HueTag>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`移除 ${member.name}`}
                          className="h-8 w-8"
                          onClick={(event) => handleRemoveInvite(member.id, event)}
                        >
                          <TrashIcon size={14} />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <KeyIcon size={18} weight="duotone" className="text-glaze-mint-700" />
                  <h3 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                    确认并激活凭证
                  </h3>
                </div>
                <StatusPill status={completed ? 'normal' : 'info'} size="sm">
                  {completed ? '凭证生效中' : '待激活'}
                </StatusPill>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2 rounded-inner bg-glaze-n25 px-4 py-3">
                  <div className="min-w-0">
                    <div className="text-xs text-glaze-n600">工作区编号</div>
                    <div className="truncate font-glaze-mono text-sm font-semibold text-glaze-n900">
                      {workspaceId}
                    </div>
                  </div>
                  <CopyButton
                    value={workspaceId}
                    size="sm"
                    onCopied={() => toast({ title: '已复制工作区编号', status: 'normal' })}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 rounded-inner bg-glaze-n25 px-4 py-3">
                  <div className="min-w-0">
                    <div className="text-xs text-glaze-n600">初始化令牌</div>
                    <div className="truncate font-glaze-mono text-sm font-semibold text-glaze-n900">
                      {activationToken.slice(0, 14)}••••••
                    </div>
                  </div>
                  <CopyButton
                    value={activationToken}
                    size="sm"
                    onCopied={() => toast({ title: '已复制初始化令牌', status: 'normal' })}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2.5 rounded-inner bg-glaze-mint-50 p-4">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-mint-900 select-none">
                  <Checkbox checked={enforceMfa} onCheckedChange={setEnforceMfa} />
                  强制管理员启用两步验证
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-mint-900 select-none">
                  <Checkbox checked={seedSample} onCheckedChange={setSeedSample} />
                  初始化示例看板与权限模板
                </label>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-glaze-n100 pt-4">
            <Button
              variant="secondary"
              size="md"
              disabled={step === 0}
              onClick={() => goToStep(step - 1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" size={15} weight="bold" />
              <span>上一步</span>
            </Button>

            <div className="flex items-center gap-2">
              {step === 2 && (
                <Button variant="ghost" size="md" onClick={() => goToStep(3)}>
                  暂不邀请
                </Button>
              )}

              {step < 3 ? (
                <Button variant="primary" size="md" onClick={handleNext}>
                  <span>下一步</span>
                  <ArrowRightIcon className="rtl:-scale-x-100" size={15} weight="bold" />
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  disabled={completed}
                  onClick={handleComplete}
                >
                  {completed ? (
                    <>
                      <CheckCircleIcon size={16} weight="fill" />
                      <span>已激活</span>
                    </>
                  ) : (
                    <>
                      <RocketLaunchIcon size={15} weight="bold" />
                      <span>激活工作区</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </Tile>
      </div>
    </section>
  )
}
