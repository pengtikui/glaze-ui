import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  PlusIcon,
  ReceiptIcon,
  TrendDownIcon,
  TrendUpIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { BankCardCard } from '@/components/cards/bank-card-card'
import {
  CurrencyConverterCard,
  type CurrencyConverterCurrency,
  type CurrencyConverterState,
} from '@/components/cards/currency-converter-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { getIbanCountry, IbanField, isValidIban } from '@/components/ui/iban-field'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { StatusPill } from '@/components/ui/status-pill'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import {
  TREND_HUES,
  TREND_STATUS,
  type Hue,
  type MarketTrend,
} from '@/lib/tokens'

export interface FinanceTransferFxBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** Payer account on the bank card */
  account?: TransferSourceAccount
  /** Available balance in the base currency; pass it together with onBalanceChange to control it */
  balance?: number
  /** Balance the block starts with when it manages it itself; the account's balanceValue if omitted */
  defaultBalance?: number
  /** Called with the balance left when a transfer is deducted */
  onBalanceChange?: (balance: number, eventDetails: FinanceTransferFxBlockChangeEventDetails) => void
  /** Supported currencies and exchange rates */
  currencies?: CurrencyConverterCurrency[]
  /** Saved beneficiaries; pass it together with onBeneficiariesChange to control the list */
  beneficiaries?: TransferBeneficiary[]
  /** Saved beneficiaries the block starts with when it manages the list itself */
  defaultBeneficiaries?: TransferBeneficiary[]
  /** Called with the next list when a recipient is added */
  onBeneficiariesChange?: (
    beneficiaries: TransferBeneficiary[],
    eventDetails: FinanceTransferFxBlockChangeEventDetails,
  ) => void
  /** Reference exchange rate movements */
  fxTrends?: FxRateTrendItem[]
  /** Amount the converter starts with */
  defaultAmount?: number
  /** Called with the new recipient when an account is added to the recipients */
  onBeneficiaryAdd?: (beneficiary: TransferBeneficiary) => void
  /** Called with the receipt after the transfer is confirmed */
  onTransfer?: (receipt: TransferReceipt) => void
  /** Called with the receipt when the download receipt button is pressed */
  onDownloadReceipt?: (receipt: TransferReceipt) => void
}

export type FinanceTransferFxBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface TransferSourceAccount {
  /** Bank name */
  bank: string
  /** Account holder */
  holder: string
  /** Card or account number */
  number: string
  /** Expiry date (MM/YY) */
  expiry: string
  /** Available balance (base currency CNY) */
  balanceValue: number
  /** Balance currency symbol */
  currency?: string
  /** Card network */
  network?: string
}

export interface TransferBeneficiary {
  /** Unique recipient ID */
  id: string
  /** Recipient or company name */
  name: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Recipient bank and region */
  bank: string
  /** Masked account number or IBAN */
  accountMask: string
  /** Recipient currency code */
  currency: string
  /** Clearing channel and estimated time */
  eta: string
}

export interface FxRateTrendItem {
  /** Currency pair name (e.g. `USD/CNY`) */
  pair: string
  /** Latest reference rate */
  rate: string
  /** Daily change text */
  change: string
  /** Direction of change */
  trend: MarketTrend
}

export interface TransferReceipt {
  /** Transfer reference number */
  referenceNo: string
  /** Recipient info */
  beneficiary: TransferBeneficiary
  /** Source currency */
  fromCurrency: string
  /** Destination currency */
  toCurrency: string
  /** Amount sent */
  sendAmount: number
  /** Estimated amount received */
  receiveAmount: number
  /** Fee (in the source currency) */
  fee: number
  /** Reference rate at execution */
  rate: number
  /** Estimated arrival time */
  estimatedArrival: string
  /** Transfer note */
  note: string
  /** Submitted time */
  createdAt: string
}

const DEFAULT_ACCOUNT: TransferSourceAccount = {
  bank: '招商银行 · 企业全球户',
  holder: '云帆科技（上海）有限公司',
  number: '6225 8821 4092 6842',
  expiry: '09/29',
  balanceValue: 846250.0,
  currency: '¥',
  network: 'SWIFT / UnionPay',
}

const DEFAULT_CURRENCIES: CurrencyConverterCurrency[] = [
  { code: 'CNY', name: '人民币', rateToBase: 1 },
  { code: 'USD', name: '美元', rateToBase: 7.24 },
  { code: 'EUR', name: '欧元', rateToBase: 7.82 },
  { code: 'HKD', name: '港元', rateToBase: 0.93 },
  { code: 'SGD', name: '新加坡元', rateToBase: 5.38 },
  { code: 'JPY', name: '日元', rateToBase: 0.0485 },
]

const DEFAULT_BENEFICIARIES: TransferBeneficiary[] = [
  {
    id: 'ben-aws',
    name: 'CloudScale Pte. Ltd.',
    initials: 'CS',
    hue: 'sky',
    bank: 'DBS Bank · 新加坡',
    accountMask: 'SG42 •••• 9184',
    currency: 'USD',
    eta: '预计 1 个工作日 · 本地美元清算',
  },
  {
    id: 'ben-eu',
    name: 'Nordic Design GmbH',
    initials: 'ND',
    hue: 'periwinkle',
    bank: 'Deutsche Bank · 法兰克福',
    accountMask: 'DE89 •••• 3047',
    currency: 'EUR',
    eta: '预计 1–2 个工作日 · SEPA / SWIFT',
  },
  {
    id: 'ben-hk',
    name: '星辰物流（香港）',
    initials: '星',
    hue: 'mint',
    bank: 'HSBC · 香港',
    accountMask: 'HK19 •••• 5520',
    currency: 'HKD',
    eta: '预计 2 小时内 · FPS 转数快',
  },
]

const DEFAULT_FX_TRENDS: FxRateTrendItem[] = [
  { pair: 'USD/CNY', rate: '7.2410', change: '+0.18%', trend: 'up' },
  { pair: 'EUR/CNY', rate: '7.8205', change: '-0.12%', trend: 'down' },
  { pair: 'SGD/CNY', rate: '5.3840', change: '+0.09%', trend: 'up' },
]

function formatMoney(value: number, fractionDigits = 2): string {
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
}

// Accounts in these countries are paid in euros
const EURO_COUNTRIES = ['AT', 'BE', 'DE', 'ES', 'FI', 'FR', 'IE', 'IT', 'LU', 'NL', 'PT']

const countryNames = new Intl.DisplayNames('zh-CN', { type: 'region' })

function AddBeneficiary({ onAdd }: { onAdd: (beneficiary: TransferBeneficiary, event: React.SubmitEvent) => void }) {
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState('')
  const [iban, setIban] = React.useState('')
  const country = getIbanCountry(iban)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button size="sm" variant="ghost" />}>
        <PlusIcon size={14} weight="bold" />
        添加
      </PopoverTrigger>
      <PopoverContent align="end" className="w-90 max-w-(--available-width)">
        <PopoverHeader>
          <PopoverTitle>新收款人</PopoverTitle>
        </PopoverHeader>
        <form
          className="flex flex-col gap-3.5"
          onSubmit={(event) => {
            event.preventDefault()
            if (!country) return
            onAdd(
              {
                id: `ben-${iban}`,
                name: name.trim(),
                initials: name.trim().slice(0, 1).toUpperCase(),
                hue: 'lilac',
                bank: countryNames.of(country) ?? country,
                accountMask: `${iban.slice(0, 4)} •••• ${iban.slice(-4)}`,
                currency: 'EUR',
                eta: '预计 1–2 个工作日 · SEPA / SWIFT',
              },
              event,
            )
            setOpen(false)
            setName('')
            setIban('')
          }}
        >
          <Field>
            <FieldLabel>户名</FieldLabel>
            <Input value={name} onValueChange={setName} placeholder="个人或公司名称" />
          </Field>
          <Field validationMode="onBlur">
            <FieldLabel>IBAN</FieldLabel>
            <IbanField countries={EURO_COUNTRIES} value={iban} onValueChange={(next) => setIban(next)} />
            <FieldError match="customError" />
          </Field>
          <Button type="submit" disabled={!name.trim() || !isValidIban(iban) || !EURO_COUNTRIES.includes(country!)}>
            添加收款人
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

export function FinanceTransferFxBlock({
  title = '跨境汇款与换汇',
  subtitle,
  account = DEFAULT_ACCOUNT,
  balance: balanceProp,
  defaultBalance,
  onBalanceChange,
  currencies = DEFAULT_CURRENCIES,
  beneficiaries: beneficiariesProp,
  defaultBeneficiaries = DEFAULT_BENEFICIARIES,
  onBeneficiariesChange,
  fxTrends = DEFAULT_FX_TRENDS,
  defaultAmount = 12500,
  onBeneficiaryAdd,
  onTransfer,
  onDownloadReceipt,
  className,
  ...props
}: FinanceTransferFxBlockProps) {
  const toast = useToast()
  const [balanceValue, setBalanceValue] = useControllableState<number, FinanceTransferFxBlockChangeEventDetails>(
    balanceProp,
    defaultBalance ?? account.balanceValue,
    onBalanceChange,
  )
  const [beneficiaries, setBeneficiaries] = useControllableState<
    TransferBeneficiary[],
    FinanceTransferFxBlockChangeEventDetails
  >(beneficiariesProp, defaultBeneficiaries, onBeneficiariesChange)
  const [beneficiaryId, setBeneficiaryId] = React.useState(beneficiaries[0]?.id ?? '')
  const [note, setNote] = React.useState('Q4 海外云服务结算')
  const [receipt, setReceipt] = React.useState<TransferReceipt | null>(null)

  const rateOf = React.useCallback(
    (code: string) => currencies.find((c) => c.code === code)?.rateToBase ?? 1,
    [currencies],
  )

  const [fxState, setFxState] = React.useState<CurrencyConverterState>(() => {
    const fromRate = rateOf('CNY')
    const toRate = rateOf('USD')
    return {
      from: 'CNY',
      to: 'USD',
      amount: defaultAmount,
      result: (defaultAmount * fromRate) / toRate,
    }
  })

  const activeBeneficiary = React.useMemo(
    () => beneficiaries.find((b) => b.id === beneficiaryId) ?? beneficiaries[0]!,
    [beneficiaries, beneficiaryId],
  )

  const validAmount = Number.isFinite(fxState.amount) && fxState.amount > 0 ? fxState.amount : 0
  const unitRate = rateOf(fxState.from) / rateOf(fxState.to)
  const fee = validAmount > 0 ? Math.max(35, Number((validAmount * 0.0035).toFixed(2))) : 0
  const netSend = Math.max(0, validAmount - fee)
  const netReceive = netSend * unitRate

  const handleConfirmTransfer = async () => {
    const deductedCny = validAmount * rateOf(fxState.from)
    // Rejecting slides the knob back and shows the error label
    if (deductedCny > balanceValue) throw new Error('Insufficient balance')

    // Replace with the request to your bank
    await new Promise((resolve) => setTimeout(resolve, 900))

    const now = new Date()
    const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    const created: TransferReceipt = {
      referenceNo: `FX${now.getFullYear()}${String(Math.floor(100000 + Math.random() * 900000))}`,
      beneficiary: activeBeneficiary,
      fromCurrency: fxState.from,
      toCurrency: fxState.to,
      sendAmount: validAmount,
      receiveAmount: netReceive,
      fee,
      rate: unitRate,
      estimatedArrival: activeBeneficiary.eta,
      note: note.trim() || '跨境贸易结算',
      createdAt: `今天 ${timeLabel}`,
    }

    setBalanceValue(Math.max(0, Number((balanceValue - deductedCny).toFixed(2))), createChangeEventDetails('none'))
    setReceipt(created)
    onTransfer?.(created)
    toast({
      title: '跨境汇款已受理',
      description: `向 ${activeBeneficiary.name} 汇出 ${formatMoney(netReceive)} ${fxState.to}`,
      status: 'normal',
    })
  }

  return (
    <section
      data-slot="finance-transfer-fx-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status="normal" size="sm">
              直连清算通道正常
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {fxTrends.map((item) => (
            <div
              key={item.pair}
              className="inline-flex items-center gap-2 rounded-full bg-glaze-n0 px-3 py-1.5 text-xs"
            >
              <span className="font-glaze-mono font-semibold text-glaze-n700">{item.pair}</span>
              <span className="font-glaze-mono font-bold text-glaze-n900 tabular-nums">
                {item.rate}
              </span>
              <span
                className="inline-flex items-center gap-0.5 font-glaze-mono font-semibold tabular-nums"
                style={{
                  color:
                    item.trend === 'flat'
                      ? 'var(--glaze-n600)'
                      : TREND_HUES[item.trend][700],
                }}
              >
                {item.trend === 'up' && <TrendUpIcon size={12} weight="bold" />}
                {item.trend === 'down' && <TrendDownIcon size={12} weight="bold" />}
                <bdi dir="ltr">{item.change}</bdi>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <BankCardCard
            size="f"
            tone="ink"
            bank={account.bank}
            holder={account.holder}
            number={account.number}
            expiry={account.expiry}
            balance={formatMoney(balanceValue)}
            currency={account.currency ?? '¥'}
            network={account.network}
          />

          <CurrencyConverterCard
            size="f"
            tone="white"
            title="实时换汇试算"
            currencies={currencies}
            defaultFrom="CNY"
            defaultTo="USD"
            defaultAmount={defaultAmount}
            updatedAt="实时参考汇率"
            onChange={setFxState}
          />

          <Tile size="f" tone="sky" className="min-h-0 justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-(--tile-soft)">主要货币对当日波动</span>
              <span className="text-xs text-(--tile-soft)">中间价参考</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {fxTrends.map((item) => (
                <div
                  key={item.pair}
                  className="glaze-glass-60 flex items-center justify-between gap-2 rounded-inner px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="font-glaze-mono text-xs font-medium text-(--tile-soft)">
                      {item.pair}
                    </div>
                    <div className="font-glaze-mono text-base font-semibold text-(--tile-ink) tabular-nums">
                      {item.rate}
                    </div>
                  </div>
                  <StatusPill status={TREND_STATUS[item.trend]} showDot={false} size="sm">
                    <bdi dir="ltr">{item.change}</bdi>
                  </StatusPill>
                </div>
              ))}
            </div>
          </Tile>
        </div>

        <div className="lg:col-span-5">
          {receipt ? (
            <Tile size="f" tone="white" className="h-full justify-between gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon size={22} weight="fill" className="text-glaze-mint-500" />
                    <span className="font-glaze-display text-xl font-semibold text-glaze-n900">
                      汇款回单
                    </span>
                  </div>
                  <StatusPill status="normal" size="sm">
                    银行已受理
                  </StatusPill>
                </div>

                <div className="rounded-inner bg-glaze-mint-50 px-4 py-3.5">
                  <div className="text-xs font-medium text-glaze-mint-700">预计收款金额</div>
                  <div className="mt-1 flex items-baseline gap-1.5 font-glaze-display text-3xl leading-none font-bold text-glaze-mint-900 tabular-nums">
                    <span>{formatMoney(receipt.receiveAmount)}</span>
                    <span className="font-glaze-mono text-base font-semibold">
                      {receipt.toCurrency}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 rounded-inner bg-glaze-n25 p-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">回单编号</span>
                    <div className="flex items-center gap-1.5">
                      <code className="font-glaze-mono font-semibold text-glaze-n900">
                        {receipt.referenceNo}
                      </code>
                      <CopyButton value={receipt.referenceNo} size="icon" variant="ghost" className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">收款方</span>
                    <span className="truncate font-semibold text-glaze-n900">
                      {receipt.beneficiary.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">汇出总额</span>
                    <span className="font-glaze-mono font-semibold text-glaze-n900 tabular-nums">
                      {formatMoney(receipt.sendAmount)} {receipt.fromCurrency}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">手续费</span>
                    <span className="font-glaze-mono font-medium text-glaze-n700 tabular-nums">
                      {formatMoney(receipt.fee)} {receipt.fromCurrency}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">附言</span>
                    <span className="truncate text-glaze-n900">{receipt.note}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-glaze-n150 pt-2.5">
                    <span className="text-glaze-n600">预计到账</span>
                    <span className="text-end text-xs font-medium text-glaze-n900">
                      {receipt.estimatedArrival}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    toast({
                      title: `已下载回单 ${receipt.referenceNo}.pdf`,
                      status: 'info',
                    })
                    onDownloadReceipt?.(receipt)
                  }}
                >
                  <ReceiptIcon size={15} weight="bold" />
                  <span>下载回单</span>
                </Button>
                <Button size="sm" variant="primary" onClick={() => setReceipt(null)}>
                  <span>发起新汇款</span>
                  <ArrowRightIcon className="rtl:-scale-x-100" size={14} weight="bold" />
                </Button>
              </div>
            </Tile>
          ) : (
            <Tile size="f" tone="white" className="h-full justify-between gap-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-glaze-display text-base font-semibold text-glaze-n900">
                    选择收款人
                  </span>
                  <AddBeneficiary
                    onAdd={(beneficiary, event) => {
                      const next = [...beneficiaries.filter((item) => item.id !== beneficiary.id), beneficiary]
                      if (!setBeneficiaries(next, createChangeEventDetails('item-press', event))) return
                      setBeneficiaryId(beneficiary.id)
                      onBeneficiaryAdd?.(beneficiary)
                    }}
                  />
                </div>

                <BaseRadioGroup
                  aria-label="选择收款人"
                  value={activeBeneficiary?.id ?? null}
                  onValueChange={(next) => {
                    if (next != null) setBeneficiaryId(next)
                  }}
                  className="flex flex-col gap-2"
                >
                  {beneficiaries.map((ben) => {
                    const selected = activeBeneficiary?.id === ben.id
                    return (
                      <BaseRadio.Root
                        key={ben.id}
                        value={ben.id}
                        nativeButton
                        render={<button type="button" />}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-inner border-0 px-3.5 py-2.5 text-start transition-colors duration-150 outline-none',
                          'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                          selected
                            ? 'bg-glaze-accent-50 ring-2 ring-inset ring-glaze-accent-500'
                            : 'bg-glaze-n25 hover:bg-glaze-n50',
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar hue={ben.hue} size="sm">
                            <AvatarFallback>{ben.initials}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-glaze-n900">
                              {ben.name}
                            </div>
                            <div className="truncate text-xs text-glaze-n600">
                              {ben.bank} · <span className="font-glaze-mono">{ben.accountMask}</span>
                            </div>
                          </div>
                        </div>
                        <HueTag hue={ben.hue} size="xs" className="font-glaze-mono">
                          {ben.currency}
                        </HueTag>
                      </BaseRadio.Root>
                    )
                  })}
                </BaseRadioGroup>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-glaze-n600" htmlFor="transfer-note">
                    汇款附言
                  </label>
                  <Input
                    id="transfer-note"
                    size="sm"
                    surface="soft"
                    placeholder="填写发票号或贸易用途"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-2 rounded-inner bg-glaze-n25 p-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">汇出金额</span>
                    <span className="font-glaze-mono font-semibold text-glaze-n900 tabular-nums">
                      {formatMoney(validAmount)} {fxState.from}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-glaze-n600">汇款手续费（0.35%）</span>
                    <span className="font-glaze-mono font-medium text-glaze-n700 tabular-nums">
                      {formatMoney(fee)} {fxState.from}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-glaze-n150 pt-2.5">
                    <span className="font-semibold text-glaze-n900">预计对方实收</span>
                    <span className="font-glaze-display text-xl font-semibold text-glaze-n900 tabular-nums">
                      {formatMoney(netReceive)}{' '}
                      <span className="font-glaze-mono text-sm font-semibold text-glaze-n600">
                        {fxState.to}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-glaze-n600">
                    <ClockIcon size={13} weight="bold" className="shrink-0" />
                    <span className="truncate">{activeBeneficiary.eta}</span>
                  </div>
                </div>
              </div>

              <SwipeToConfirm disabled={validAmount <= 0} onConfirm={handleConfirmTransfer}>
                <SwipeToConfirmLabel>
                  {(status) =>
                    ({ idle: '滑动汇款', pending: '正在汇出', confirmed: '已汇出', error: '余额不足' })[status]
                  }
                </SwipeToConfirmLabel>
                <SwipeToConfirmThumb />
              </SwipeToConfirm>
            </Tile>
          )}
        </div>
      </div>
    </section>
  )
}
