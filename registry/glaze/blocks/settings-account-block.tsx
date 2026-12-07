import * as React from 'react'
import { QuickSettingsCard } from '@/components/cards/quick-settings-card'
import { AlertDialog } from '@/components/ui/alert-dialog'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { OTPField } from '@/components/ui/otp-field'
import { Select } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

export function SettingsAccountBlock() {
  const toast = useToast()
  const [mfaCode, setMfaCode] = React.useState('')
  const [mfaEnabled, setMfaEnabled] = React.useState(false)
  const [dangerOpen, setDangerOpen] = React.useState(false)

  const profileForm = useForm({
    defaultValues: {
      displayName: '林知夏',
      email: 'lin@glaze.design',
      timezone: 'Asia/Shanghai',
      bio: '前端工程师，负责订单与结算。',
    },
    onSubmit: async ({ value }) => {
      toast({
        title: '资料已保存',
        description: `${value.displayName} · ${value.timezone}`,
        status: 'normal',
      })
    },
  })

  return (
    <Tile tone="white" className="gap-6 p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Avatar fallback="林" hue="periwinkle" size="lg" />
          <h2 className="m-0 font-glaze-display text-[22px] font-extrabold text-glaze-sky-900">
            账户设置
          </h2>
        </div>
        <StatusPill
          status={mfaEnabled ? 'normal' : 'warning'}
          label={mfaEnabled ? '两步验证已开启' : '未开启两步验证'}
        />
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">个人资料</TabsTrigger>
          <TabsTrigger value="security">安全</TabsTrigger>
          <TabsTrigger value="notifications">通知</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="pt-4">
          <Form form={profileForm} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <profileForm.Field
                name="displayName"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写姓名' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>姓名</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </profileForm.Field>

              <profileForm.Field name="timezone">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>时区</FormLabel>
                    <FormControl>
                      <Select
                        value={field.state.value}
                        onValueChange={(v) => field.handleChange(v ?? 'Asia/Shanghai')}
                        options={[
                          { value: 'Asia/Shanghai', label: 'UTC+8 · 上海 / 北京' },
                          { value: 'Asia/Tokyo', label: 'UTC+9 · 东京' },
                          { value: 'America/Los_Angeles', label: 'UTC-8 · 旧金山' },
                        ]}
                      />
                    </FormControl>
                  </FormItem>
                )}
              </profileForm.Field>
            </div>

            <profileForm.Field name="bio">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel>简介</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormControl>
                </FormItem>
              )}
            </profileForm.Field>

            <div className="flex justify-end">
              <FormSubmit variant="primary">保存</FormSubmit>
            </div>
          </Form>
        </TabsContent>

        <TabsContent value="security" className="flex flex-col gap-5 pt-4">
          <div className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-glaze-display text-[16px] font-extrabold text-glaze-n900">
                两步验证
              </span>
              <StatusPill
                status={mfaEnabled ? 'normal' : 'info'}
                label={mfaEnabled ? '已开启' : '未开启'}
                size="sm"
              />
            </div>
            <p className="m-0 text-[13px] text-glaze-n700">
              验证器 App 中的 6 位验证码
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <OTPField surface="white" value={mfaCode} onValueChange={setMfaCode} />
              <Button
                variant="primary"
                size="sm"
                disabled={mfaCode.length < 6}
                onClick={() => {
                  setMfaEnabled(true)
                  setMfaCode('')
                  toast({ title: '两步验证已开启', status: 'normal' })
                }}
              >
                开启
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-coral-50 p-5">
            <div>
              <div className="font-glaze-display text-[15px] font-extrabold text-glaze-coral-700">
                其他设备
              </div>
              <div className="mt-0.5 text-[12.5px] text-glaze-coral-700/80">
                4 台设备已登录
              </div>
            </div>
            <Button variant="danger" size="sm" onClick={() => setDangerOpen(true)}>
              全部下线
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="pt-4">
          <QuickSettingsCard
            tone="sky"
            title="通知方式"
            className="min-h-0"
            settings={[
              { id: 'n1', label: '告警短信', desc: 'P0 / P1 告警', defaultChecked: true, hue: 'coral' },
              { id: 'n2', label: '经营周报邮件', desc: '每周一 09:00', defaultChecked: true, hue: 'periwinkle' },
              { id: 'n3', label: '新设备登录提醒', desc: '邮件', defaultChecked: true, hue: 'mint' },
              { id: 'n4', label: '产品更新', desc: '新版本发布时', defaultChecked: false, hue: 'sky' },
            ]}
          />
        </TabsContent>
      </Tabs>

      <AlertDialog
        open={dangerOpen}
        onOpenChange={setDangerOpen}
        title="让其他设备全部下线？"
        description="这些设备需要重新登录。"
        confirmLabel="全部下线"
        cancelLabel="取消"
        danger
        onConfirm={() => {
          setDangerOpen(false)
          toast({ title: '4 台设备已下线', status: 'warning' })
        }}
      />
    </Tile>
  )
}
