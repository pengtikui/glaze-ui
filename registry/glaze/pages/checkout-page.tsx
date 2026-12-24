import * as React from 'react'
import { CheckCircleIcon, CreditCardIcon, LockSimpleIcon, WalletIcon, WechatLogoIcon } from '@phosphor-icons/react'
import CoffeeIcon from 'kubai-icons-react/icons/coffee'
import KettleIcon from 'kubai-icons-react/icons/kettle'
import MugIcon from 'kubai-icons-react/icons/mug'
import { OrderTrackingCard } from '@/components/cards/order-tracking-card'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  CreditCardField,
  CreditCardFieldBrand,
  CreditCardFieldCvc,
  CreditCardFieldExpiry,
  CreditCardFieldGroup,
  CreditCardFieldNumber,
  isValidCreditCard,
  type CreditCardValue,
} from '@/components/ui/credit-card-field'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

const ITEMS: { id: string; name: string; variant: string; price: number; quantity: number; icon: React.ReactNode; hue: Hue }[] = [
  { id: 'kettle', name: '细口手冲壶', variant: '600ml · 磨砂白', price: 268, quantity: 1, icon: <KettleIcon />, hue: 'peach' },
  { id: 'beans', name: '云南保山日晒豆', variant: '250g · 中浅烘', price: 78, quantity: 2, icon: <CoffeeIcon />, hue: 'lemon' },
  { id: 'mug', name: '双层玻璃杯', variant: '350ml · 两只装', price: 96, quantity: 1, icon: <MugIcon />, hue: 'sky' },
]

const ADDRESSES = [
  { id: 'home', label: '家', name: '陆佳禾 138 0013 8420', detail: '杭州市拱墅区湖墅南路 260 号 3 幢 1202' },
  { id: 'office', label: '公司', name: '陆佳禾 138 0013 8420', detail: '杭州市滨江区江南大道 588 号 B 座 9 层' },
]

const SHIPPING = [
  { id: 'standard', label: '标准快递', eta: '12 月 4 日前送达', price: 0 },
  { id: 'express', label: '次日达', eta: '明天 18:00 前送达', price: 18 },
  { id: 'pickup', label: '门店自提', eta: '湖墅南路店 · 2 小时后可取', price: 0 },
]

const PAYMENTS = [
  { id: 'wechat', label: '微信支付', icon: WechatLogoIcon },
  { id: 'alipay', label: '支付宝', icon: WalletIcon },
  { id: 'card', label: '银行卡', icon: CreditCardIcon },
]

const COUPONS = [
  { value: 'none', label: '不使用', off: 0 },
  { value: 'new', label: '新客立减 ¥30', off: 30 },
  { value: 'over500', label: '满 500 减 60', off: 60 },
]

const EMPTY_CARD: CreditCardValue = { number: '', expiry: '', cvc: '' }

const money = (value: number) => `¥${value.toLocaleString('zh-CN')}`

/** Row of a radio group; the whole row is the label. */
function OptionRow({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3.5 rounded-inner bg-glaze-n25 p-4 transition-colors hover:bg-glaze-n50 has-data-checked:bg-glaze-accent-100',
        className,
      )}
      {...props}
    />
  )
}

export function CheckoutPage() {
  const toast = useToast()
  const [address, setAddress] = React.useState('home')
  const [shipping, setShipping] = React.useState('standard')
  const [payment, setPayment] = React.useState('wechat')
  const [card, setCard] = React.useState(EMPTY_CARD)
  const [coupon, setCoupon] = React.useState('over500')
  const [note, setNote] = React.useState('')
  const [paid, setPaid] = React.useState(false)
  const [paying, setPaying] = React.useState(false)

  const method = SHIPPING.find((item) => item.id === shipping)!
  const recipient = ADDRESSES.find((item) => item.id === address)!
  const subtotal = ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = COUPONS.find((item) => item.value === coupon)?.off ?? 0
  const total = subtotal + method.price - discount
  const canPay = payment !== 'card' || isValidCreditCard(card)

  React.useEffect(() => {
    if (!paying) return
    const timer = window.setTimeout(() => {
      setPaying(false)
      setPaid(true)
      window.scrollTo({ top: 0 })
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [paying])

  const pay = () => {
    if (!canPay) {
      toast({ title: '银行卡信息不完整', status: 'warning' })
      return
    }
    setPaying(true)
  }

  const summary = (
    <div className="flex flex-col gap-5">
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {ITEMS.map((item) => (
          <li key={item.id} className="flex items-center gap-3.5">
            <FeatureIcon hue={item.hue} surface="tinted">{item.icon}</FeatureIcon>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">{item.name}</span>
              <span className="truncate text-xs text-glaze-n600">
                {item.variant} × {item.quantity}
              </span>
            </span>
            <span className="text-sm font-medium tabular-nums">{money(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <Field>
        <FieldLabel>优惠券</FieldLabel>
        <Select items={COUPONS} value={coupon} onValueChange={(value) => value && setCoupon(value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {COUPONS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <dl className="m-0 flex flex-col gap-2.5 text-sm">
        <div className="flex justify-between">
          <dt className="text-glaze-n600">商品</dt>
          <dd className="m-0 tabular-nums">{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-glaze-n600">运费</dt>
          <dd className="m-0 tabular-nums">{method.price ? money(method.price) : '免运费'}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <dt className="text-glaze-n600">优惠</dt>
            <dd className="m-0 text-glaze-accent-700 tabular-nums">−{money(discount)}</dd>
          </div>
        )}
      </dl>
    </div>
  )

  return (
    <div className="glaze-accent-peach min-h-screen bg-glaze-canvas text-glaze-n900">
      <header className="mx-auto flex h-16 max-w-248 items-center justify-between px-4 sm:px-6">
        <span className="font-glaze-display text-xl font-semibold tracking-tight">半山咖啡</span>
        <span className="flex items-center gap-1.5 text-sm text-glaze-n600">
          <LockSimpleIcon size={16} aria-hidden />
          安全支付
        </span>
      </header>

      {paid ? (
        <main className="mx-auto flex max-w-160 flex-col gap-4 px-4 py-10 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-4 pb-4">
            <CheckCircleIcon size={48} weight="fill" className="text-glaze-mint-500" aria-hidden />
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">已付款 {money(total)}</h1>
          </div>
          <OrderTrackingCard
            size="f"
            className="min-h-0 gap-6"
            orderNo="BS2026 1201 0846"
            carrier={method.label}
            status="info"
            statusLabel="备货中"
            eta={method.eta}
            currentStep={1}
            steps={[
              { label: '已付款', time: '14:32' },
              { label: '备货' },
              { label: shipping === 'pickup' ? '可取货' : '配送' },
              { label: shipping === 'pickup' ? '已取货' : '签收' },
            ]}
          />
          <Tile className="min-h-0 gap-4">
            <span className="text-base font-semibold">{recipient.name}</span>
            <span className="text-sm text-glaze-n600">
              {shipping === 'pickup' ? '湖墅南路店 · 湖墅南路 188 号' : recipient.detail}
            </span>
          </Tile>
          <Button variant="soft" className="self-start" onClick={() => setPaid(false)}>
            返回订单
          </Button>
        </main>
      ) : (
        <main className="mx-auto grid max-w-248 grid-cols-1 items-start gap-6 px-4 py-6 pb-32 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:pb-16">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight lg:col-span-2">结算</h1>

          <Tile className="min-h-0 lg:hidden">
            <Collapsible>
              <CollapsibleTrigger>
                <span className="flex flex-1 justify-between pr-3">
                  <span>{ITEMS.length} 件商品</span>
                  <span className="tabular-nums">{money(total)}</span>
                </span>
              </CollapsibleTrigger>
              <CollapsibleContent className="pt-4">{summary}</CollapsibleContent>
            </Collapsible>
          </Tile>

          <div className="flex min-w-0 flex-col gap-4">
            <Tile className="min-h-0 gap-5">
              <h2 className="m-0 text-xl font-semibold">收货地址</h2>
              <RadioGroup value={address} onValueChange={(value) => setAddress(value as string)} aria-label="收货地址">
                {ADDRESSES.map((item) => (
                  <OptionRow key={item.id}>
                    <Radio value={item.id} />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        {item.label} · {item.name}
                      </span>
                      <span className="text-sm text-glaze-n600">{item.detail}</span>
                    </span>
                  </OptionRow>
                ))}
              </RadioGroup>
            </Tile>

            <Tile className="min-h-0 gap-5">
              <h2 className="m-0 text-xl font-semibold">配送</h2>
              <RadioGroup value={shipping} onValueChange={(value) => setShipping(value as string)} aria-label="配送方式">
                {SHIPPING.map((item) => (
                  <OptionRow key={item.id}>
                    <Radio value={item.id} />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-sm font-medium">{item.label}</span>
                      <span className="text-sm text-glaze-n600">{item.eta}</span>
                    </span>
                    <span className="text-sm font-medium tabular-nums">{item.price ? money(item.price) : '免费'}</span>
                  </OptionRow>
                ))}
              </RadioGroup>
              <Field>
                <FieldLabel>备注</FieldLabel>
                <Input value={note} onChange={(event) => setNote(event.target.value)} placeholder="如：放门口" />
              </Field>
            </Tile>

            <Tile className="min-h-0 gap-5">
              <h2 className="m-0 text-xl font-semibold">支付方式</h2>
              <RadioGroup
                value={payment}
                onValueChange={(value) => setPayment(value as string)}
                aria-label="支付方式"
                className="grid grid-cols-1 sm:grid-cols-3"
              >
                {PAYMENTS.map((item) => (
                  <OptionRow key={item.id} className="gap-2.5">
                    <item.icon size={22} aria-hidden />
                    <span className="flex-1 text-sm font-medium">{item.label}</span>
                    <Radio value={item.id} />
                  </OptionRow>
                ))}
              </RadioGroup>
              {payment === 'card' && (
                <CreditCardField value={card} onValueChange={setCard}>
                  <CreditCardFieldGroup>
                    <CreditCardFieldNumber />
                    <CreditCardFieldBrand />
                  </CreditCardFieldGroup>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <CreditCardFieldGroup>
                      <CreditCardFieldExpiry />
                    </CreditCardFieldGroup>
                    <CreditCardFieldGroup>
                      <CreditCardFieldCvc />
                    </CreditCardFieldGroup>
                  </div>
                </CreditCardField>
              )}
            </Tile>
          </div>

          <Tile className="sticky top-6 hidden min-h-0 gap-6 lg:flex">
            {summary}
            <div className="flex items-baseline justify-between border-t border-glaze-n100 pt-5">
              <span className="text-base font-medium">应付</span>
              <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">{money(total)}</span>
            </div>
            <Button size="lg" loading={paying} onClick={pay}>
              付款
            </Button>
          </Tile>

          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 bg-glaze-n0 px-4 py-3 lg:hidden">
            <span className="font-glaze-display text-2xl font-semibold tracking-tight tabular-nums">{money(total)}</span>
            <Button size="lg" loading={paying} onClick={pay}>
              付款
            </Button>
          </div>
        </main>
      )}
    </div>
  )
}
