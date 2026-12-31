import * as React from 'react'
import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Slider, SliderControl, SliderIndicator, SliderLabel, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface MortgageTerms {
  /** Amount borrowed */
  amount: number
  /** Years to pay it back */
  years: number
  /** Yearly interest rate in percent */
  rate: number
}

export interface MortgageCalculatorCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Terms the sliders start on */
  defaultTerms: MortgageTerms
  /** Smallest and largest amount, with the slider step */
  amountRange?: [min: number, max: number, step: number]
  /** Symbol placed before the amounts */
  currency?: string
  /** Called with the terms and the monthly payment when a slider moves */
  onTermsChange?: (terms: MortgageTerms, monthly: number) => void
}

/** Equal monthly payments: interest first, principal later. */
function plan({ amount, years, rate }: MortgageTerms) {
  const months = years * 12
  const r = rate / 1200
  const monthly = r === 0 ? amount / months : (amount * r) / (1 - (1 + r) ** -months)
  let owed = amount
  const byYear = Array.from({ length: years }, () => {
    let interest = 0
    for (let m = 0; m < 12; m++) {
      const due = owed * r
      interest += due
      owed -= monthly - due
    }
    return { interest, principal: monthly * 12 - interest }
  })
  return { monthly, byYear, interest: monthly * months - amount }
}

export function MortgageCalculatorCard({
  title = '房贷试算',
  defaultTerms,
  amountRange = [200000, 6000000, 50000],
  currency = '¥',
  onTermsChange,
  size = 'l',
  tone = 'mint',
  className,
  ...props
}: MortgageCalculatorCardProps) {
  const theme = TILE_THEMES[tone]
  const [terms, setTerms] = React.useState(defaultTerms)
  const { monthly, byYear, interest } = plan(terms)
  const money = (value: number) => `${currency}${Math.round(value).toLocaleString('en-US')}`
  const hue: Hue = theme.dark || theme.id === 'white' ? 'accent' : (theme.id as Hue)

  const update = (patch: Partial<MortgageTerms>) => {
    const next = { ...terms, ...patch }
    setTerms(next)
    onTermsChange?.(next, plan(next).monthly)
  }

  const controls = [
    { key: 'amount', label: '贷款金额', text: money(terms.amount), min: amountRange[0], max: amountRange[1], step: amountRange[2] },
    { key: 'years', label: '年限', text: `${terms.years} 年`, min: 5, max: 30, step: 1 },
    { key: 'rate', label: '年利率', text: `${terms.rate.toFixed(2)}%`, min: 1, max: 8, step: 0.05 },
  ] as const

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} data-slot="mortgage-calculator-card" className={cn(tall ? 'gap-4' : 'gap-5', className)} {...props}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex flex-col">
          <span className="text-sm text-(--tile-soft)">{title} · 每月还</span>
          <span className={cn('font-bold tracking-tight tabular-nums', tall ? 'text-4xl' : 'text-5xl')}>{money(monthly)}</span>
        </div>
        <div className={cn('flex', tall ? 'items-baseline gap-2' : 'flex-col sm:items-end')}>
          <span className="text-xs text-(--tile-soft)">利息总额</span>
          <span className="text-lg font-semibold tabular-nums">{money(interest)}</span>
        </div>
      </div>

      <div className={tall ? 'relative min-h-16 flex-1' : 'contents'}>
        <BarChart
          aria-label={title}
          data={byYear.map((year, i) => ({ year: i + 1, principal: Math.round(year.principal), interest: Math.round(year.interest) }))}
          xKey="year"
          series={[
            { dataKey: 'principal', label: '本金', color: theme.accent },
            { dataKey: 'interest', label: '利息', color: alpha(theme.accent, 40) },
          ]}
          stacked
          barCategoryGap={1}
          showGrid={false}
          showLegend={!tall}
          showXAxis={!tall}
          xAxisProps={{ ticks: [1, Math.round(terms.years / 2), terms.years], interval: 0 }}
          xTickFormatter={(year) => `第 ${year} 年`}
          labelFormatter={(year) => `第 ${year} 年`}
          valueFormatter={(value) => money(Number(value))}
          animate={false}
          margin={{ left: 12, right: 16 }}
          className={tall ? 'absolute inset-0 h-full' : 'h-48'}
        />
      </div>

      <div className={cn('flex flex-col', tall ? 'gap-2' : 'gap-3')}>
        {controls.map((control) => (
          <Slider
            key={control.key}
            hue={hue}
            min={control.min}
            max={control.max}
            step={control.step}
            value={terms[control.key]}
            onValueChange={(value) => update({ [control.key]: value as number })}
            className={cn('grid items-center', tall ? 'grid-cols-2 gap-y-1' : 'grid-cols-[4.5rem_1fr_6.5rem] gap-3')}
          >
            <SliderLabel className="text-sm font-normal text-(--tile-soft)">{control.label}</SliderLabel>
            <SliderControl className={tall ? 'order-last col-span-2' : undefined}>
              <SliderTrack className="bg-(--tile-track)">
                <SliderIndicator />
                <SliderThumb />
              </SliderTrack>
            </SliderControl>
            <span className="text-end text-sm font-semibold tabular-nums">{control.text}</span>
          </Slider>
        ))}
      </div>
    </Tile>
  )
}
