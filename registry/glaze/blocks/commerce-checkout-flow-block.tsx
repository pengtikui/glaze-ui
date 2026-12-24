import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import {
  BuildingsIcon,
  CreditCardIcon,
  LockSimpleIcon,
  MinusIcon,
  PlusIcon,
  QrCodeIcon,
  ShoppingBagIcon,
  TagIcon,
  TrashIcon,
  XIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import CheckIcon from 'kubai-icons-react/icons/circle-check'
import { Button } from '@/components/ui/button'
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
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { formatPhoneNumberIntl, PhoneField } from '@/components/ui/phone-field'
import { QrCode } from '@/components/ui/qr-code'
import { RollingNumber } from '@/components/ui/rolling-number'
import { Separator } from '@/components/ui/separator'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'
import type { Hue } from '@/lib/tokens'

export type CommerceCheckoutFlowBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'input-change' | 'none'>

export interface CommerceCheckoutFlowBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle */
  subtitle?: string
  /** Cart items; pass it together with onItemsChange to control the list */
  items?: CheckoutCartItem[]
  /** Cart items the block starts with when it manages the list itself */
  defaultItems?: CheckoutCartItem[]
  /** Called with the next cart when a quantity changes or an item is removed or restored */
  onItemsChange?: (items: CheckoutCartItem[], eventDetails: CommerceCheckoutFlowBlockChangeEventDetails) => void
  /** Shipping and billing address; pass it together with onAddressChange to control the form */
  address?: CheckoutAddress
  /** Initial shipping and billing address */
  defaultAddress?: CheckoutAddress
  /** Called with the next address when one of its fields is edited */
  onAddressChange?: (address: CheckoutAddress, eventDetails: CommerceCheckoutFlowBlockChangeEventDetails) => void
  /** Selected payment method; pass it together with onPaymentMethodChange to control it */
  paymentMethod?: CheckoutPaymentMethod
  /** Initial payment method */
  defaultPaymentMethod?: CheckoutPaymentMethod
  /** Called with the next payment method when another one is picked */
  onPaymentMethodChange?: (
    paymentMethod: CheckoutPaymentMethod,
    eventDetails: CommerceCheckoutFlowBlockChangeEventDetails,
  ) => void
  /** Card details the card form starts with */
  defaultCard?: CreditCardValue
  /** Link encoded in the wallet payment QR code; built from the total when omitted */
  paymentUrl?: string
  /** Tax rate (0–1), defaults to 0.06 */
  taxRate?: number
  /** Valid coupon code (defaults to `GLAZE20`, 20% off) */
  promoCode?: string
  /** Coupon discount ratio (0–1), defaults to 0.2 */
  promoDiscountRate?: number
  /** Called after the order is submitted */
  onCheckout?: (payload: CheckoutOrderPayload) => void
}

export type CheckoutPaymentMethod = 'card' | 'digital' | 'wire'

export interface CheckoutCartItem {
  /** Unique item ID */
  id: string
  /** Product or plan name */
  name: string
  /** Variant or billing period */
  spec: string
  /** Unit price (CNY) */
  price: number
  /** Quantity */
  quantity: number
  /** Icon hue */
  hue: Hue
}

export interface CheckoutAddress {
  /** Recipient or contact */
  recipient: string
  /** Phone number in international form, such as `+8613800138420` */
  phone: string
  /** Billing email */
  email: string
  /** Shipping or invoice address */
  street: string
  /** Order note or invoice title */
  note?: string
}

export interface CheckoutOrderPayload {
  /** Generated order number */
  orderNo: string
  /** Line items */
  items: CheckoutCartItem[]
  /** Shipping and billing info */
  address: CheckoutAddress
  /** Selected payment method */
  paymentMethod: CheckoutPaymentMethod
  /** Applied coupon code */
  appliedPromo?: string
  /** Item subtotal */
  subtotal: number
  /** Discount amount */
  discount: number
  /** Tax amount */
  tax: number
  /** Total paid */
  total: number
}

const DEFAULT_ITEMS: CheckoutCartItem[] = [
  {
    id: 'plan-team-pro',
    name: '团队专业版年付席位',
    spec: '含无限项目 · 审计日志 · 优先响应',
    price: 1680,
    quantity: 2,
    hue: 'periwinkle',
  },
  {
    id: 'addon-ai-pack',
    name: '推理额度加速包',
    spec: '500 万 Token / 月 · 跨工作区共享',
    price: 490,
    quantity: 1,
    hue: 'sky',
  },
  {
    id: 'kit-hardware-key',
    name: 'FIDO2 企业安全密钥',
    spec: 'USB-C + NFC · 顺丰次日达',
    price: 360,
    quantity: 1,
    hue: 'mint',
  },
]

const DEFAULT_ADDRESS: CheckoutAddress = {
  recipient: '沈知行',
  phone: '+8613800138420',
  email: 'billing@starlight.cn',
  street: '上海市徐汇区漕河泾开发区桂平路 418 号 A 座 12 层',
  note: '开具增值税电子专用发票 · 抬头：星芒科技有限公司',
}

const DEFAULT_CARD: CreditCardValue = { number: '4242424242424242', expiry: '0829', cvc: '123' }

const PAYMENT_OPTIONS: {
  id: CheckoutPaymentMethod
  label: string
  hint: string
  icon: React.ComponentType<{ size?: number; weight?: 'bold' | 'duotone' }>
}[] = [
  { id: 'card', label: '银行卡', hint: 'Visa / 银联 / 企业信用卡', icon: CreditCardIcon },
  { id: 'digital', label: '微信 / 支付宝', hint: '扫码即时到账', icon: QrCodeIcon },
  { id: 'wire', label: '对公转账', hint: '生成专属对公收款账号', icon: BuildingsIcon },
]

export function CommerceCheckoutFlowBlock({
  title = '确认订单与支付',
  subtitle,
  items: itemsProp,
  defaultItems = DEFAULT_ITEMS,
  onItemsChange,
  address: addressProp,
  defaultAddress = DEFAULT_ADDRESS,
  onAddressChange,
  paymentMethod: paymentMethodProp,
  defaultPaymentMethod = 'card',
  onPaymentMethodChange,
  defaultCard = DEFAULT_CARD,
  paymentUrl,
  taxRate = 0.06,
  promoCode = 'GLAZE20',
  promoDiscountRate = 0.2,
  onCheckout,
  className,
  ...props
}: CommerceCheckoutFlowBlockProps) {
  const toast = useToast()
  const [items, setItems] = useControllableState<CheckoutCartItem[], CommerceCheckoutFlowBlockChangeEventDetails>(
    itemsProp,
    defaultItems,
    onItemsChange,
  )
  // The cart as first rendered, which "restore" and "new order" go back to
  const [initialItems] = React.useState(items)
  const [address, setAddress] = useControllableState<CheckoutAddress, CommerceCheckoutFlowBlockChangeEventDetails>(
    addressProp,
    defaultAddress,
    onAddressChange,
  )
  const [paymentMethod, setPaymentMethod] = useControllableState<
    CheckoutPaymentMethod,
    CommerceCheckoutFlowBlockChangeEventDetails
  >(paymentMethodProp, defaultPaymentMethod, onPaymentMethodChange)
  const [cardValid, setCardValid] = React.useState(() => isValidCreditCard(defaultCard))
  const [promoInput, setPromoInput] = React.useState('')
  const [appliedPromo, setAppliedPromo] = React.useState<string | null>(null)
  const [promoError, setPromoError] = React.useState<string | null>(null)
  const [submittedOrder, setSubmittedOrder] = React.useState<CheckoutOrderPayload | null>(null)

  const totalCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const subtotal = React.useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  )

  const discount = React.useMemo(
    () => (appliedPromo ? Math.round(subtotal * promoDiscountRate) : 0),
    [appliedPromo, subtotal, promoDiscountRate],
  )

  const taxable = Math.max(0, subtotal - discount)
  const tax = Math.round(taxable * taxRate)
  const total = taxable + tax

  const updateQty = (event: React.MouseEvent, id: string, delta: number) => {
    setItems(
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
      createChangeEventDetails('item-press', event),
    )
  }

  const removeItem = (event: React.MouseEvent, id: string) => {
    const removed = setItems(
      items.filter((item) => item.id !== id),
      createChangeEventDetails('item-press', event),
    )
    if (removed) toast({ title: '已从清单移除商品', status: 'info' })
  }

  const editAddress = (event: React.ChangeEvent, patch: Partial<CheckoutAddress>) => {
    setAddress({ ...address, ...patch }, createChangeEventDetails('input-change', event))
  }

  const handleApplyPromo = (e: React.SubmitEvent) => {
    e.preventDefault()
    const normalized = promoInput.trim().toUpperCase()
    if (!normalized) return
    if (normalized === promoCode.toUpperCase()) {
      setAppliedPromo(normalized)
      setPromoError(null)
      setPromoInput('')
      toast({
        title: `优惠码 ${normalized} 已生效`,
        description: `订单享 ${Math.round((1 - promoDiscountRate) * 10)} 折优惠`,
        status: 'normal',
      })
    } else {
      setPromoError(`无效优惠码，请试试 ${promoCode}`)
      toast({ title: '优惠码不可用', description: `可输入 ${promoCode} 享 8 折`, status: 'warning' })
    }
  }

  const handleSubmitOrder = () => {
    if (items.length === 0) {
      toast({ title: '请先保留至少一件商品', status: 'warning' })
      return
    }
    if (!address.recipient.trim() || !address.street.trim()) {
      toast({ title: '请补全收件人与地址信息', status: 'warning' })
      return
    }
    if (paymentMethod === 'card' && !cardValid) {
      toast({ title: '请检查银行卡信息', status: 'warning' })
      return
    }
    const orderNo = `ORD-2026-${String(Math.floor(100000 + Math.random() * 900000))}`
    const payload: CheckoutOrderPayload = {
      orderNo,
      items,
      address,
      paymentMethod,
      appliedPromo: appliedPromo ?? undefined,
      subtotal,
      discount,
      tax,
      total,
    }
    setSubmittedOrder(payload)
    onCheckout?.(payload)
    toast({
      title: '订单已提交并完成支付',
      description: `订单号 ${orderNo} · 实付 ¥${total.toLocaleString()}`,
      status: 'normal',
    })
  }

  const handleReset = (event: React.MouseEvent) => {
    setSubmittedOrder(null)
    setItems(initialItems, createChangeEventDetails('item-press', event))
    setAppliedPromo(null)
    setPromoError(null)
  }

  if (submittedOrder) {
    const methodLabel =
      PAYMENT_OPTIONS.find((opt) => opt.id === submittedOrder.paymentMethod)?.label ?? '银行卡'
    return (
      <section
        data-slot="commerce-checkout-flow-block"
        className={cn('flex w-full flex-col gap-5', className)}
        {...props}
      >
        <Tile size="f" tone="white" className="items-center gap-5 py-10 text-center">
          <FeatureIcon hue="mint" surface="tinted" size="xl"><CheckIcon /></FeatureIcon>
          <div className="flex flex-col items-center gap-1.5">
            <StatusPill status="normal" size="sm">支付成功</StatusPill>
            <h2 className="m-0 font-glaze-display text-2xl font-semibold text-glaze-n900">
              订单已确认
            </h2>
            <p className="m-0 font-glaze-mono text-sm text-glaze-n600">
              {submittedOrder.orderNo} · 实付 ¥{submittedOrder.total.toLocaleString()}
            </p>
          </div>

          <div className="grid w-full max-w-xl grid-cols-1 gap-3 rounded-inner bg-glaze-n25 p-4 text-left sm:grid-cols-2">
            <div>
              <div className="text-xs text-glaze-n600">收件人与邮箱</div>
              <div className="mt-1 text-sm font-semibold text-glaze-n900">
                {submittedOrder.address.recipient} · {formatPhoneNumberIntl(submittedOrder.address.phone)}
              </div>
              <div className="mt-0.5 text-xs text-glaze-n600">{submittedOrder.address.email}</div>
            </div>
            <div>
              <div className="text-xs text-glaze-n600">支付方式与地址</div>
              <div className="mt-1 text-sm font-semibold text-glaze-n900">{methodLabel}</div>
              <div className="mt-0.5 line-clamp-1 text-xs text-glaze-n600">
                {submittedOrder.address.street}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button variant="secondary" size="md" onClick={handleReset}>
              返回继续下单
            </Button>
          </div>
        </Tile>
      </section>
    )
  }

  return (
    <section
      data-slot="commerce-checkout-flow-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <HueTag hue="periwinkle" size="sm">
              共 {totalCount} 件
            </HueTag>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n600">
          <LockSimpleIcon size={14} weight="bold" className="text-glaze-mint-700" />
          <span>TLS 加密结算</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <Tile size="f" tone="white" className="justify-start gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShoppingBagIcon size={18} weight="duotone" className="text-glaze-periwinkle-700" />
                <span className="font-glaze-display text-base font-semibold">商品清单</span>
              </div>
              {items.length === 0 && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={(event) => setItems(initialItems, createChangeEventDetails('item-press', event))}
                >
                  恢复默认清单
                </Button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="rounded-inner bg-glaze-n25 px-4 py-8 text-center text-sm text-glaze-n600">
                清单暂无商品
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <ItemIcon hue={item.hue} size="md">
                        <ShoppingBagIcon weight="duotone" />
                      </ItemIcon>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-glaze-n900">
                          {item.name}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-glaze-n600">
                          {item.spec}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="inline-flex items-center gap-1 rounded-full bg-glaze-n0 p-1">
                        <button
                          type="button"
                          aria-label={`减少 ${item.name} 数量`}
                          onClick={(event) => updateQty(event, item.id, -1)}
                          className={cn(
                            'glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n900 hover:bg-glaze-n100',
                            PRESS_CLASS,
                          )}
                        >
                          <MinusIcon size={12} weight="bold" />
                        </button>
                        <span className="min-w-7 text-center font-glaze-mono text-sm font-semibold tabular-nums text-glaze-n900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`增加 ${item.name} 数量`}
                          onClick={(event) => updateQty(event, item.id, 1)}
                          className={cn(
                            'glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n900 hover:bg-glaze-n100',
                            PRESS_CLASS,
                          )}
                        >
                          <PlusIcon size={12} weight="bold" />
                        </button>
                      </div>

                      <span className="min-w-20 text-right font-glaze-mono text-sm font-semibold tabular-nums text-glaze-n900">
                        ¥{(item.price * item.quantity).toLocaleString()}
                      </span>

                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-glaze-n500"
                        aria-label={`移除 ${item.name}`}
                        onClick={(event) => removeItem(event, item.id)}
                      >
                        <TrashIcon size={14} weight="bold" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Tile>

          <Tile size="f" tone="white" className="justify-start gap-4">
            <span className="font-glaze-display text-base font-semibold">收货与账单信息</span>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <Field>
                <FieldLabel>收件人</FieldLabel>
                <Input
                  value={address.recipient}
                  onChange={(e) => editAddress(e, { recipient: e.target.value })}
                  placeholder="姓名"
                />
              </Field>
              <Field>
                <FieldLabel>联系电话</FieldLabel>
                <PhoneField
                  value={address.phone}
                  onValueChange={(phone, eventDetails) => setAddress({ ...address, phone }, eventDetails)}
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>账单邮箱</FieldLabel>
                <Input
                  type="email"
                  value={address.email}
                  onChange={(e) => editAddress(e, { email: e.target.value })}
                  placeholder="name@company.com"
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>收货 / 账单地址</FieldLabel>
                <Input
                  value={address.street}
                  onChange={(e) => editAddress(e, { street: e.target.value })}
                  placeholder="省市区及详细地址"
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>发票与备注</FieldLabel>
                <Textarea
                  value={address.note ?? ''}
                  onChange={(e) => editAddress(e, { note: e.target.value })}
                  placeholder="发票抬头或配送备注（选填）"
                  className="min-h-18"
                />
              </Field>
            </div>
          </Tile>

          <Tile size="f" tone="white" className="justify-start gap-4">
            <span className="font-glaze-display text-base font-semibold">支付方式</span>
            <BaseRadioGroup
              aria-label="支付方式"
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            >
              {PAYMENT_OPTIONS.map((option) => {
                const Icon = option.icon
                const active = paymentMethod === option.id
                return (
                  <BaseRadio.Root
                    key={option.id}
                    value={option.id}
                    nativeButton
                    render={<button type="button" />}
                    className={cn(
                      'flex cursor-pointer flex-col items-start gap-2 rounded-inner p-3.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                      active
                        ? 'bg-glaze-accent-100 text-glaze-accent-900'
                        : 'bg-glaze-n25 text-glaze-n900 hover:bg-glaze-n50',
                    )}
                  >
                    <Icon size={20} weight="duotone" />
                    <div>
                      <div className="text-sm font-semibold">{option.label}</div>
                      <div className="mt-0.5 text-xs opacity-75">{option.hint}</div>
                    </div>
                  </BaseRadio.Root>
                )
              })}
            </BaseRadioGroup>

            {paymentMethod === 'card' && (
              <CreditCardField
                defaultValue={defaultCard}
                onValueChange={(card) => setCardValid(isValidCreditCard(card))}
                className="grid grid-cols-2 gap-3 rounded-inner bg-glaze-n25 p-4"
              >
                <Field validationMode="onBlur" className="col-span-2">
                  <FieldLabel>银行卡号</FieldLabel>
                  <CreditCardFieldGroup surface="white">
                    <CreditCardFieldNumber />
                    <CreditCardFieldBrand />
                  </CreditCardFieldGroup>
                  <FieldError match="customError" />
                </Field>
                <Field validationMode="onBlur">
                  <FieldLabel>有效期</FieldLabel>
                  <CreditCardFieldGroup surface="white">
                    <CreditCardFieldExpiry />
                  </CreditCardFieldGroup>
                  <FieldError match="customError" />
                </Field>
                <Field validationMode="onBlur">
                  <FieldLabel>安全码</FieldLabel>
                  <CreditCardFieldGroup surface="white">
                    <CreditCardFieldCvc />
                  </CreditCardFieldGroup>
                  <FieldError match="customError" />
                </Field>
              </CreditCardField>
            )}

            {paymentMethod === 'digital' && (
              <div className="flex items-center gap-4 rounded-inner bg-glaze-n25 p-4">
                <QrCode
                  value={paymentUrl ?? `https://pay.starlight.cn/checkout?amount=${total}`}
                  aria-label="付款码"
                  className="size-32"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-sm font-medium text-glaze-n900">用微信或支付宝扫码</span>
                  <span className="text-2xl font-semibold tracking-tight text-glaze-n900">
                    ¥{total.toLocaleString()}
                  </span>
                  <span className="text-xs text-glaze-n600">15 分钟内有效</span>
                </div>
              </div>
            )}

            {paymentMethod === 'wire' && (
              <div className="rounded-inner bg-glaze-n25 px-4 py-3 text-sm text-glaze-n700">
                对公账户将在订单确认后发至 <span className="font-glaze-mono font-semibold text-glaze-n900">{address.email}</span>，款项到账自动激活席位。
              </div>
            )}
          </Tile>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <Tile size="f" tone="periwinkle" className="justify-between gap-5 lg:sticky lg:top-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-glaze-display text-lg font-semibold">费用明细</span>
                <span className="text-xs font-medium opacity-75">{totalCount} 件商品</span>
              </div>

              <form onSubmit={handleApplyPromo} className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Input
                    surface="white"
                    size="sm"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value)
                      if (promoError) setPromoError(null)
                    }}
                    placeholder={`输入优惠码（如 ${promoCode}）`}
                    aria-label="优惠码"
                    className="font-glaze-mono uppercase"
                  />
                  <Button type="submit" size="sm" variant="primary" className="h-9 px-4">
                    <TagIcon size={14} weight="bold" />
                    <span>应用</span>
                  </Button>
                </div>

                {appliedPromo && (
                  <div className="flex items-center justify-between rounded-control glaze-glass-60 px-3 py-1.5 text-xs">
                    <span className="font-glaze-mono font-semibold text-glaze-mint-700">
                      {appliedPromo} · 已减 {Math.round(promoDiscountRate * 100)}%
                    </span>
                    <button
                      type="button"
                      aria-label="移除优惠码"
                      onClick={() => setAppliedPromo(null)}
                      className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-glaze-n700 hover:bg-glaze-n50"
                    >
                      <XIcon size={12} weight="bold" />
                    </button>
                  </div>
                )}

                {promoError && (
                  <span className="text-xs font-medium text-glaze-coral-700">{promoError}</span>
                )}
              </form>

              <div className="flex flex-col gap-2.5 rounded-inner glaze-glass-60 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-glaze-n700">商品小计</span>
                  <span className="font-glaze-mono font-semibold tabular-nums text-glaze-n900">
                    ¥{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-glaze-n700">优惠抵扣</span>
                  <span className="font-glaze-mono font-semibold tabular-nums text-glaze-mint-700">
                    -¥{discount.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-glaze-n700">税费（{Math.round(taxRate * 100)}%）</span>
                  <span className="font-glaze-mono font-semibold tabular-nums text-glaze-n900">
                    ¥{tax.toLocaleString()}
                  </span>
                </div>
                <Separator className="my-1" />
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold text-glaze-n900">应付总额</span>
                  <RollingNumber
                    value={total}
                    prefix="¥"
                    className="font-glaze-display text-3xl leading-none font-bold text-glaze-n900"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                size="lg"
                variant="primary"
                className="w-full"
                disabled={items.length === 0}
                onClick={handleSubmitOrder}
              >
                {paymentMethod === 'digital' ? '我已付款' : `支付 ¥${total.toLocaleString()}`}
              </Button>
              <div className="text-center text-xs opacity-75">
                7 天无理由退订 · 电子发票自动发送至账单邮箱
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  )
}
