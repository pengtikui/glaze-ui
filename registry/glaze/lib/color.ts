/** Notations a color can be written in */
export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch'

/** One number of a color; `alpha` is the opacity and belongs to every notation */
export type ColorChannel = 'red' | 'green' | 'blue' | 'hue' | 'saturation' | 'lightness' | 'chroma' | 'alpha'

/** Channels of each notation in the order they are written; hex has none of its own */
export const COLOR_CHANNELS: Record<ColorFormat, readonly ColorChannel[]> = {
  hex: [],
  rgb: ['red', 'green', 'blue'],
  hsl: ['hue', 'saturation', 'lightness'],
  oklch: ['lightness', 'chroma', 'hue'],
}

/** Where a channel sits in its notation and how it is written */
export interface ColorChannelSpec {
  /** Notation the channel is read in */
  format: Exclude<ColorFormat, 'hex'>
  /** Place among the three numbers of the notation; -1 for opacity */
  index: number
  /** Largest value: 255 in RGB, 360 for hues, 100 for percentages and opacity, 1 and 0.4 for OKLCH lightness and chroma */
  max: number
  /** Change made by one press of an arrow key */
  step: number
  /** Decimals kept when it is shown */
  digits: number
}

/** Hue in degrees; saturation, brightness and opacity from 0 to 1 */
export interface Hsva {
  h: number
  s: number
  v: number
  a: number
}

type Channels = [number, number, number]

const clamp = (value: number, min = 0, max = 1) => Math.min(Math.max(value, min), max)
const round = (value: number, digits = 0) => Number(value.toFixed(digits))

function hsvToRgb({ h, s, v }: Hsva): Channels {
  const channel = (offset: number) => {
    const position = (offset + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(position, 4 - position, 1))
  }
  return [channel(5), channel(3), channel(1)]
}

function rgbToHsv([red, green, blue]: Channels, alpha: number): Hsva {
  const max = Math.max(red, green, blue)
  const range = max - Math.min(red, green, blue)
  let hue = 0
  if (range > 0) {
    if (max === red) hue = ((green - blue) / range) % 6
    else if (max === green) hue = (blue - red) / range + 2
    else hue = (red - green) / range + 4
  }
  return { h: (hue * 60 + 360) % 360, s: max === 0 ? 0 : range / max, v: max, a: alpha }
}

function hslToRgb(hue: number, saturation: number, lightness: number): Channels {
  const amount = saturation * Math.min(lightness, 1 - lightness)
  const channel = (offset: number) => {
    const position = (offset + hue / 30) % 12
    return lightness - amount * Math.max(-1, Math.min(position - 3, 9 - position, 1))
  }
  return [channel(0), channel(8), channel(4)]
}

const toLinear = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
const fromLinear = (value: number) =>
  value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055

function oklchToRgb(lightness: number, chroma: number, hue: number): Channels {
  const angle = (hue * Math.PI) / 180
  const a = chroma * Math.cos(angle)
  const b = chroma * Math.sin(angle)
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  const linear: Channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return linear.map((value) => clamp(fromLinear(clamp(value)))) as Channels
}

function rgbToOklch(channels: Channels) {
  const [red, green, blue] = channels.map(toLinear)
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue)
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue)
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue)
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const chroma = Math.hypot(a, b)
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: chroma,
    h: chroma < 0.0005 ? 0 : ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360,
  }
}

/** Reads `50%` as half of `scale` and a bare number as is. */
const readNumber = (text: string, scale: number) =>
  text.endsWith('%') ? (Number.parseFloat(text) / 100) * scale : Number.parseFloat(text)

/** Reads hex, `rgb()`, `hsl()` and `oklch()`. Returns `null` for anything else. */
export function parseColor(text: string): Hsva | null {
  const source = text.trim().toLowerCase()

  const hex = /^#?([\da-f]{3,8})$/.exec(source)?.[1]
  if (hex) {
    if (hex.length === 5 || hex.length === 7) return null
    const digits = hex.length < 6 ? hex.replace(/./g, '$&$&') : hex
    const [red, green, blue, alpha = 1] = digits.match(/../g)!.map((pair) => Number.parseInt(pair, 16) / 255)
    return rgbToHsv([red, green, blue], alpha)
  }

  const [, notation, body] = /^(rgb|hsl|oklch)a?\(([^)]+)\)$/.exec(source) ?? []
  const parts = body?.split(/[\s,/]+/).filter(Boolean)
  if (!parts || parts.length < 3 || parts.length > 4) return null
  const alpha = parts[3] ? clamp(readNumber(parts[3], 1)) : 1
  const hue = (((Number.parseFloat(parts[notation === 'hsl' ? 0 : 2]) || 0) % 360) + 360) % 360
  let channels: Channels
  if (notation === 'rgb') {
    channels = parts.slice(0, 3).map((part) => clamp(readNumber(part, 255) / 255)) as Channels
  } else if (notation === 'hsl') {
    const [saturation, lightness] = parts.slice(1, 3).map((part) => clamp(Number.parseFloat(part) / 100))
    channels = hslToRgb(hue, saturation, lightness)
  } else {
    channels = oklchToRgb(clamp(readNumber(parts[0], 1)), Math.max(readNumber(parts[1], 0.4), 0), hue)
  }
  if (channels.some(Number.isNaN) || Number.isNaN(alpha)) return null
  const color = rgbToHsv(channels, alpha)
  // Greys carry no hue in RGB, so keep the one that was written
  return color.s === 0 && notation === 'hsl' ? { ...color, h: hue } : color
}

function hsvToHsl({ h, s, v }: Hsva): Channels {
  const lightness = v * (1 - s / 2)
  const room = Math.min(lightness, 1 - lightness)
  return [h, room === 0 ? 0 : (v - lightness) / room, lightness]
}

/**
 * Looks a channel up in `format`, or in the first notation that has it when `format` does not, so
 * `red` works while hex is shown.
 */
export function getColorChannelSpec(channel: ColorChannel, format: ColorFormat = 'rgb'): ColorChannelSpec {
  const spaces = ['rgb', 'hsl', 'oklch'] as const
  const space = spaces.find((id) => id === format && COLOR_CHANNELS[id].includes(channel)) ??
    spaces.find((id) => COLOR_CHANNELS[id].includes(channel)) ??
    'rgb'
  const spec = { format: space, index: COLOR_CHANNELS[space].indexOf(channel) }
  if (channel === 'alpha' || space === 'hsl') return { ...spec, max: channel === 'hue' ? 360 : 100, step: 1, digits: 0 }
  if (space === 'rgb') return { ...spec, max: 255, step: 1, digits: 0 }
  if (channel === 'hue') return { ...spec, max: 360, step: 1, digits: 1 }
  return { ...spec, max: channel === 'chroma' ? 0.4 : 1, step: 0.01, digits: 3 }
}

/** The three numbers of a color as `format` writes them, before rounding. Hex reads as RGB. */
export function getColorChannels(color: Hsva, format: ColorFormat = 'rgb'): number[] {
  if (format === 'hsl') {
    const [hue, saturation, lightness] = hsvToHsl(color)
    return [hue, saturation * 100, lightness * 100]
  }
  if (format === 'oklch') {
    const { l, c, h } = rgbToOklch(hsvToRgb(color))
    return [l, c, h]
  }
  return hsvToRgb(color).map((value) => value * 255)
}

/**
 * The color three such numbers stand for. Opacity comes from `base`, and so do the hue of a grey
 * and the saturation of black, which the numbers leave open.
 */
export function fromColorChannels(values: readonly number[], format: ColorFormat, base: Hsva): Hsva {
  const [first, second, third] = values
  if (format === 'hsl') {
    const lightness = third / 100
    const brightness = lightness + (second / 100) * Math.min(lightness, 1 - lightness)
    return { h: first, s: brightness === 0 ? base.s : 2 * (1 - lightness / brightness), v: brightness, a: base.a }
  }
  const color = rgbToHsv(
    format === 'oklch' ? oklchToRgb(first, second, third) : [first / 255, second / 255, third / 255],
    base.a,
  )
  return { ...color, h: color.s === 0 ? base.h : color.h, s: color.v === 0 ? base.s : color.s }
}

/** Writes a color in the given notation; opacity is left out when it is 1. */
export function formatColor(color: Hsva, format: ColorFormat = 'hex'): string {
  const channels = hsvToRgb(color)
  const suffix = color.a < 1 ? ` / ${round(color.a, 2)}` : ''

  if (format === 'hex') {
    return `#${[...channels, ...(color.a < 1 ? [color.a] : [])]
      .map((value) => Math.round(value * 255).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()}`
  }
  if (format === 'rgb') {
    return `rgb(${channels.map((value) => Math.round(value * 255)).join(' ')}${suffix})`
  }
  if (format === 'hsl') {
    const [hue, saturation, lightness] = hsvToHsl(color)
    return `hsl(${round(hue) % 360} ${round(saturation * 100)}% ${round(lightness * 100)}%${suffix})`
  }
  const { l, c, h } = rgbToOklch(channels)
  return `oklch(${round(l, 3)} ${round(c, 3)} ${round(h, 1)}${suffix})`
}

/** Contrast between two colors, 1 to 21. Body text needs 4.5. */
export function getContrastRatio(first: string, second: string) {
  const [lighter, darker] = [first, second]
    .map((text) => {
      const [red, green, blue] = hsvToRgb(parseColor(text) ?? { h: 0, s: 0, v: 0, a: 1 }).map(toLinear)
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue
    })
    .sort((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}
