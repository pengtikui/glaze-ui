import * as React from 'react'
import { ArrowRightIcon, ArrowsDownUpIcon, CheckIcon, ListIcon } from '@phosphor-icons/react'
import CalendarCheckIcon from 'kubai-icons-react/icons/calendar-check'
import CoinsIcon from 'kubai-icons-react/icons/coins'
import StoreIcon from 'kubai-icons-react/icons/store'
import { BarTrendCard } from '@/components/cards/bar-trend-card'
import { LeaveBalanceCard } from '@/components/cards/leave-balance-card'
import { ShiftRosterCard } from '@/components/cards/shift-roster-card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Field, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from '@/components/ui/menu'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

const NAV = [
  { href: '#features', label: '功能' },
  { href: '#pricing', label: '价格' },
  { href: '#faq', label: '常见问题' },
]

const CUSTOMERS = ['半山咖啡', '禾木烘焙', '青柚便利', '一间书店', '北岸健身', '小满花店']

const SWAP: { name: string; initials: string; hue: Hue; shift: string }[] = [
  { name: '方晓晴', initials: '方', hue: 'peach', shift: '周五 早班' },
  { name: '贺之舟', initials: '贺', hue: 'sky', shift: '周六 早班' },
]

const PLANS = [
  {
    id: 'solo',
    name: '单店',
    monthly: 0,
    unit: '10 人以内',
    features: ['排班表与换班', '手机查看班次', '保留 3 个月记录'],
  },
  {
    id: 'chain',
    name: '连锁',
    monthly: 12,
    unit: '每人每月',
    features: ['多门店借调', '客流预测排班', '工时与加班核算', '导出工资表'],
    highlighted: true,
  },
  {
    id: 'group',
    name: '集团',
    monthly: 20,
    unit: '每人每月',
    features: ['区域权限', '对接考勤机与薪资系统', '单点登录', '专属客服'],
  },
]

const FAQS = [
  { id: 'import', question: '现有的排班表能导入吗？', answer: '支持 Excel 和 CSV，按姓名和日期自动对应，导入后可以逐格修改。' },
  { id: 'phone', question: '店员需要装 App 吗？', answer: '不需要。班次通过短信或微信发送，点开链接就能看，也可以在网页上申请换班。' },
  { id: 'rule', question: '能限制连续上班天数吗？', answer: '可以按门店设置每周最长工时、最少休息时间和连续上班天数，超出时该格会标红。' },
  { id: 'cancel', question: '怎么退订？', answer: '在账单页关闭续费即可，已付的月份用完后转为单店版，数据保留 90 天。' },
]

const YEARLY_DISCOUNT = 0.8

type Billing = 'monthly' | 'yearly'

export function LandingPage() {
  const toast = useToast()
  const [billing, setBilling] = React.useState<Billing>('yearly')
  const [trialOpen, setTrialOpen] = React.useState(false)
  const [phone, setPhone] = React.useState('')

  const submitTrial = (event: React.SubmitEvent) => {
    event.preventDefault()
    setTrialOpen(false)
    setPhone('')
    toast({ title: '试用已开通', description: '登录链接已发到手机', status: 'normal' })
  }

  return (
    <div className="glaze-accent-peach min-h-screen scroll-smooth bg-glaze-canvas text-glaze-n900">
      <header className="sticky top-0 z-30 bg-glaze-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-312 items-center gap-8 px-4 sm:px-6">
          <a href="#top" className="font-glaze-display text-xl font-semibold tracking-tight text-glaze-n900 no-underline">
            班次
          </a>
          <nav aria-label="页面导航" className="hidden gap-1 sm:flex">
            {NAV.map((item) => (
              <Button key={item.href} variant="ghost" nativeButton={false} render={<a href={item.href} />}>
                {item.label}
              </Button>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">
              登录
            </Button>
            <Button onClick={() => setTrialOpen(true)}>免费试用</Button>
            <Menu>
              <MenuTrigger
                render={
                  <Button size="icon" variant="ghost" className="sm:hidden" aria-label="打开菜单">
                    <ListIcon size={20} />
                  </Button>
                }
              />
              <MenuContent align="end">
                {NAV.map((item) => (
                  <MenuLinkItem key={item.href} href={item.href}>
                    {item.label}
                  </MenuLinkItem>
                ))}
              </MenuContent>
            </Menu>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto flex max-w-312 flex-col gap-20 px-4 pt-12 pb-20 sm:gap-28 sm:px-6 sm:pt-20">
        <section className="flex flex-col gap-12">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="m-0 font-glaze-display text-5xl leading-tight font-semibold tracking-tight sm:text-6xl sm:leading-tight">
              门店一周的班，
              <br />
              五分钟排完
            </h1>
            <div className="flex max-w-sm flex-col gap-5">
              <p className="m-0 text-lg leading-relaxed text-glaze-n700">
                按客流和可用时间排班，店员在手机上确认和换班，月底直接导出工时。
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button size="lg" onClick={() => setTrialOpen(true)}>
                  免费试用
                  <ArrowRightIcon className="rtl:-scale-x-100" size={16} weight="bold" />
                </Button>
                <Button size="lg" variant="soft" nativeButton={false} render={<a href="#pricing" />}>
                  查看价格
                </Button>
              </div>
            </div>
          </div>

          <ShiftRosterCard
            size="f"
            className="sm:p-8"
            title="静安店 · 第 49 周"
            today={2}
            days={[
              { label: '周一', date: '11/30' },
              { label: '周二', date: '12/1' },
              { label: '周三', date: '12/2' },
              { label: '周四', date: '12/3' },
              { label: '周五', date: '12/4' },
              { label: '周六', date: '12/5' },
              { label: '周日', date: '12/6' },
            ]}
            shifts={{
              am: { label: '早班', hours: '7–15', hue: 'lemon' },
              pm: { label: '中班', hours: '11–19', hue: 'peach' },
              night: { label: '晚班', hours: '15–23', hue: 'lilac' },
            }}
            staff={[
              { name: '方晓晴', initials: '方', hue: 'peach', shifts: ['am', 'am', null, 'am', 'am', 'pm', null] },
              { name: '贺之舟', initials: '贺', hue: 'sky', shifts: ['pm', 'pm', 'pm', null, null, 'am', 'am'] },
              { name: '宋以宁', initials: '宋', hue: 'mint', shifts: ['night', null, 'night', 'night', 'night', null, 'pm'] },
              { name: '罗一鸣', initials: '罗', hue: 'lilac', shifts: [null, 'night', 'am', 'pm', 'pm', 'night', 'night'] },
            ]}
          />

          <ul aria-label="客户" className="m-0 flex list-none flex-wrap items-center justify-between gap-x-8 gap-y-3 p-0 text-lg font-medium text-glaze-n600">
            {CUSTOMERS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>

        <section id="features" className="flex scroll-mt-24 flex-col gap-8">
          <h2 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight sm:text-4xl">从排班到发工资</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Tile className="justify-start gap-6 lg:col-span-2 lg:flex-row lg:items-stretch">
              <div className="flex flex-col gap-4 lg:w-2/5">
                <FeatureIcon surface="tinted"><StoreIcon /></FeatureIcon>
                <h3 className="m-0 text-xl font-semibold">跟着客流排人</h3>
                <p className="m-0 text-base leading-relaxed text-glaze-n600">
                  读取收银流水，按小时预测客流，提示哪一段缺人、哪一段多人。
                </p>
              </div>
              <BarTrendCard
                className="min-w-0 flex-1 border-transparent bg-glaze-n25"
                title="周六客流"
                totalValue={412}
                unit="人"
                bars={[
                  { label: '8', value: 38 },
                  { label: '10', value: 64 },
                  { label: '12', value: 92, highlight: true },
                  { label: '14', value: 57 },
                  { label: '16', value: 71 },
                  { label: '18', value: 60 },
                  { label: '20', value: 30 },
                ]}
              />
            </Tile>
            <Tile tone="accent" className="gap-6">
              <FeatureIcon surface="tinted"><CalendarCheckIcon /></FeatureIcon>
              <div className="relative flex flex-col gap-2">
                {SWAP.map((shift) => (
                  <span key={shift.name} className="flex items-center gap-3 rounded-inner bg-glaze-n0/70 px-4 py-3">
                    <Avatar size="sm" hue={shift.hue}>
                      <AvatarFallback>{shift.initials}</AvatarFallback>
                    </Avatar>
                    <span className="flex-1 text-sm font-medium">{shift.name}</span>
                    <span className="text-sm text-(--tile-soft)">{shift.shift}</span>
                  </span>
                ))}
                <span className="absolute top-1/2 left-1/2 flex size-8 -translate-1/2 items-center justify-center rounded-full bg-(--tile-accent) text-glaze-on-accent">
                  <ArrowsDownUpIcon size={16} weight="bold" aria-label="互换" />
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-xl font-semibold">换班不用店长传话</h3>
                <p className="m-0 text-base leading-relaxed">
                  店员互相确认后提交，系统检查工时上限，店长点一次同意。
                </p>
              </div>
            </Tile>
            <Tile className="gap-6">
              <FeatureIcon surface="tinted"><CoinsIcon /></FeatureIcon>
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-xl font-semibold">工时直接变工资表</h3>
                <p className="m-0 text-base leading-relaxed text-glaze-n600">
                  夜班补贴、加班倍数、节假日按门店规则计算，可导出 Excel。
                </p>
              </div>
            </Tile>
            <LeaveBalanceCard
              className="lg:col-span-2"
              title="方晓晴的假期"
              items={[
                { label: '年假', left: 4, total: 10, hue: 'accent' },
                { label: '调休', left: 2, total: 3, hue: 'accent' },
                { label: '病假', left: 8, total: 10, hue: 'accent' },
              ]}
            />
          </div>
        </section>

        <section id="pricing" className="flex scroll-mt-24 flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight sm:text-4xl">价格</h2>
            <SegmentedControl<Billing>
              value={billing}
              onValueChange={setBilling}
              options={[
                { value: 'monthly', label: '按月' },
                { value: 'yearly', label: '按年 8 折' },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PLANS.map((plan) => {
              const price = plan.monthly * (billing === 'yearly' ? YEARLY_DISCOUNT : 1)
              return (
                <Tile key={plan.id} tone={plan.highlighted ? 'accent' : 'white'} className="justify-start gap-6">
                  <div className="flex h-7 items-center justify-between gap-3">
                    <h3 className="m-0 text-lg font-semibold">{plan.name}</h3>
                    {plan.highlighted && (
                      <HueTag tone="solid" size="sm">
                        最多人选
                      </HueTag>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-glaze-display text-4xl font-semibold tracking-tight tabular-nums">
                      {plan.monthly === 0 ? '免费' : `¥${Number(price.toFixed(1))}`}
                    </span>
                    <span className="text-sm text-(--tile-soft)">{plan.unit}</span>
                  </div>
                  <ul className="m-0 flex flex-1 list-none flex-col gap-3 p-0 text-base">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <CheckIcon size={16} weight="bold" className="shrink-0 text-(--tile-accent)" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.highlighted ? 'primary' : 'secondary'} onClick={() => setTrialOpen(true)}>
                    {plan.monthly === 0 ? '开始使用' : '试用 14 天'}
                  </Button>
                </Tile>
              )
            })}
          </div>
        </section>

        <section id="faq" className="grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-3">
          <h2 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight sm:text-4xl">常见问题</h2>
          <Accordion defaultValue={['import']} className="lg:col-span-2">
            {FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t border-glaze-n100">
        <div className="mx-auto flex max-w-312 flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-8 text-sm text-glaze-n600 sm:px-6">
          <span>© 2026 班次科技</span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            {['服务条款', '隐私政策', '联系我们'].map((label) => (
              <a key={label} href="#top" className="text-glaze-n600 no-underline hover:text-glaze-n900">
                {label}
              </a>
            ))}
          </span>
        </div>
      </footer>

      <Dialog open={trialOpen} onOpenChange={setTrialOpen}>
        <DialogContent className="glaze-accent-peach">
          <DialogHeader>
            <DialogTitle>免费试用</DialogTitle>
          </DialogHeader>
          <form onSubmit={submitTrial}>
            <DialogBody>
              <Field>
                <FieldLabel>手机号</FieldLabel>
                <Input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  pattern="1[0-9]{10}"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="11 位手机号"
                />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <Button type="submit">开通试用</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
