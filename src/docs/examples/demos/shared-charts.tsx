

export const TRAFFIC_DATA = [
  { month: '1月', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: '2月', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: '3月', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: '4月', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: '5月', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: '6月', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

export const REVENUE_DATA = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export const PIE_DATA = [
  { name: '企业订阅', value: 540, color: 'var(--glaze-accent-700)' },
  { name: '自助专业版', value: 280, color: 'var(--glaze-accent-500)' },
  { name: '私有化授权', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API 用量', value: 110, color: 'var(--glaze-n300)' },
]

/** Half-hourly gateway load, long enough to need a range slider */
export const LOAD_DATA = Array.from({ length: 48 }, (_, i) => {
  const hour = `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
  const wave = Math.sin(((i - 14) / 48) * Math.PI * 2)
  return {
    hour,
    requests: Math.round(520 + wave * 310 + ((i * 37) % 11) * 14),
    latency: Math.round(46 + wave * 18 + ((i * 37) % 11) * 1.1),
  }
})

export const TRIAL_DATA = [
  { day: '第 1 天', score: 42, control: 40, error: 6 },
  { day: '第 3 天', score: 51, control: 44, error: 5 },
  { day: '第 7 天', score: 63, control: 49, error: [4, 7] },
  { day: '第 14 天', score: 70, control: 52, error: 4 },
  { day: '第 28 天', score: 74, control: 53, error: 3 },
]

export const CASH_DATA = [
  { month: '1月', net: 42 },
  { month: '2月', net: 18 },
  { month: '3月', net: -26 },
  { month: '4月', net: -38 },
  { month: '5月', net: 12 },
  { month: '6月', net: 55 },
  { month: '7月', net: 31 },
]

// The same data as source text, interpolated into the `code` of the chart examples

export const TRAFFIC_DATA_CODE = `const data = [
  { month: '1月', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: '2月', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: '3月', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: '4月', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: '5月', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: '6月', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]`

export const REVENUE_DATA_CODE = `const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]`

export const PIE_DATA_CODE = `const data = [
  { name: '企业订阅', value: 540, color: 'var(--glaze-accent-700)' },
  { name: '自助专业版', value: 280, color: 'var(--glaze-accent-500)' },
  { name: '私有化授权', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API 用量', value: 110, color: 'var(--glaze-n300)' },
]`

export const LOAD_DATA_CODE = `// Half-hourly gateway load, long enough to need a range slider
const data = Array.from({ length: 48 }, (_, i) => {
  const hour = \`\${String(Math.floor(i / 2)).padStart(2, '0')}:\${i % 2 ? '30' : '00'}\`
  const wave = Math.sin(((i - 14) / 48) * Math.PI * 2)
  return {
    hour,
    requests: Math.round(520 + wave * 310 + ((i * 37) % 11) * 14),
    latency: Math.round(46 + wave * 18 + ((i * 37) % 11) * 1.1),
  }
})`

export const TRIAL_DATA_CODE = `const data = [
  { day: '第 1 天', score: 42, control: 40, error: 6 },
  { day: '第 3 天', score: 51, control: 44, error: 5 },
  { day: '第 7 天', score: 63, control: 49, error: [4, 7] },
  { day: '第 14 天', score: 70, control: 52, error: 4 },
  { day: '第 28 天', score: 74, control: 53, error: 3 },
]`

export const CASH_DATA_CODE = `const data = [
  { month: '1月', net: 42 },
  { month: '2月', net: 18 },
  { month: '3月', net: -26 },
  { month: '4月', net: -38 },
  { month: '5月', net: 12 },
  { month: '6月', net: 55 },
  { month: '7月', net: 31 },
]`
