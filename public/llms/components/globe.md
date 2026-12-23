# Globe

> Dotted globe to spin, with places and routes marked on it.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/globe
```

- **Registry JSON**: `/r/globe.json`
- **Import Path**: `@/components/ui/globe`
- **Exports**: `Globe`, `GlobeMarker`, `GlobeArc`, `GlobeLabel`
- **NPM Dependencies**: `cn`, `cobe`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Showing offices, data centers, or users around the world
- Drawing routes between two places

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](/llms/components/bar-chart.md) | Comparing exact numbers by region |
| [TopologyCanvas](/llms/components/topology-canvas.md) | Showing how systems connect |

## Keyboard & Reduced Motion

- **Reduced Motion**: It does not spin by itself and jumps to a new place

## API Reference

### Globe

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location?` | `GlobeLocation \| null` | `null` | Place to turn to; the globe glides there when it changes and stops spinning |
| `defaultLocation?` | `GlobeLocation` | `[25, 105]` | Place facing the viewer at first |
| `autoRotate?` | `boolean` | `true` | Spins slowly while nobody is dragging |
| `rotationSpeed?` | `number` | `8` | Degrees per second when spinning |
| `interactive?` | `boolean` | `true` | Turns when dragged |
| `hue?` | `Hue` | `'accent'` | Color of the land, dots and lines |
| `aria-label?` | `string` | — | Describes the globe for screen readers |

### GlobeMarker

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location` | `GlobeLocation` | — | Where the dot sits |
| `size?` | `number` | `0.03` | Dot size relative to the globe |
| `hue?` | `Hue` | — | Color of the dot; the globe's `hue` when omitted |

### GlobeArc

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `GlobeLocation` | — | — |
| `to` | `GlobeLocation` | — | — |
| `hue?` | `Hue` | — | Color of the line; the globe's `hue` when omitted |

### GlobeLabel

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `MarkerEntry`

| Property | Type | Required |
| --- | --- | --- |
| `location` | `GlobeLocation` | Yes |
| `size` | `number` | Yes |
| `hue` | `Hue` | No |
| `element` | `HTMLElement \| null` | Yes |

#### `ArcEntry`

| Property | Type | Required |
| --- | --- | --- |
| `from` | `GlobeLocation` | Yes |
| `to` | `GlobeLocation` | Yes |
| `hue` | `Hue` | No |

#### `GlobeContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `addMarker` | `(marker: MarkerEntry) => () => void` | Yes |
| `addArc` | `(arc: ArcEntry) => () => void` | Yes |

## Source Code

```tsx
import * as React from 'react'
import createGlobe, { type COBEOptions } from 'cobe'
import { cn } from 'cn'
import { useReducedMotionPreference } from '@/lib/motion'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

/** Latitude and longitude in degrees */
export type GlobeLocation = [latitude: number, longitude: number]

export interface GlobeProps extends React.ComponentProps<'div'> {
  /** Place to turn to; the globe glides there when it changes and stops spinning */
  location?: GlobeLocation | null
  /** Place facing the viewer at first */
  defaultLocation?: GlobeLocation
  /** Spins slowly while nobody is dragging */
  autoRotate?: boolean
  /** Degrees per second when spinning */
  rotationSpeed?: number
  /** Turns when dragged */
  interactive?: boolean
  /** Color of the land, dots and lines */
  hue?: Hue
  /** Describes the globe for screen readers */
  'aria-label'?: string
}

type Rgb = [number, number, number]

interface MarkerEntry {
  location: GlobeLocation
  size: number
  hue?: Hue
  /** Follows the place on the surface */
  element: HTMLElement | null
}

interface ArcEntry {
  from: GlobeLocation
  to: GlobeLocation
  hue?: Hue
}

interface GlobeContextValue {
  /** Both return a function that takes the entry off the globe */
  addMarker: (marker: MarkerEntry) => () => void
  addArc: (arc: ArcEntry) => () => void
}

const GlobeContext = React.createContext<GlobeContextValue | null>(null)

function useGlobe() {
  const context = React.useContext(GlobeContext)
  if (!context) throw new Error('Globe parts must be used inside <Globe>.')
  return context
}

const RADIUS = 0.8
const ELEVATION = 0.02
const MAX_TILT = 1.2

const toRadians = (degrees: number) => (degrees * Math.PI) / 180

/** Angles that put a place in the middle of the visible side. */
const toAngles = ([latitude, longitude]: GlobeLocation) => ({
  phi: -Math.PI / 2 - toRadians(longitude),
  theta: Math.min(Math.max(toRadians(latitude), -MAX_TILT), MAX_TILT),
})

/** Where a place lands on the canvas, as 0–1 shares of its width and height. */
function project([latitude, longitude]: GlobeLocation, phi: number, theta: number) {
  const lat = toRadians(latitude)
  const lng = toRadians(longitude)
  const radius = RADIUS + ELEVATION
  const x = radius * Math.cos(lat) * Math.cos(phi + lng)
  const y = radius * Math.sin(lat)
  const z = -radius * Math.cos(lat) * Math.sin(phi + lng)
  return {
    x: (x + 1) / 2,
    y: (1 - (Math.cos(theta) * y - Math.sin(theta) * z)) / 2,
    depth: Math.sin(theta) * y + Math.cos(theta) * z,
  }
}

/** Resolves any CSS color, including variables and oklch(), to the 0–1 channels WebGL wants. */
function createColorReader(element: HTMLElement) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const probe = document.createElement('span')
  probe.hidden = true
  element.append(probe)
  return {
    read(color: string): Rgb {
      probe.style.color = color
      if (!context) return [0.5, 0.5, 0.5]
      context.fillStyle = getComputedStyle(probe).color
      context.fillRect(0, 0, 1, 1)
      const [red, green, blue] = context.getImageData(0, 0, 1, 1).data
      return [red / 255, green / 255, blue / 255]
    },
    dispose: () => probe.remove(),
  }
}

/** Spinning dotted globe. Set the size with `className`; put GlobeMarker and GlobeArc inside. */
export function Globe({
  location = null,
  defaultLocation = [25, 105],
  autoRotate = true,
  rotationSpeed = 8,
  interactive = true,
  hue = 'accent',
  className,
  children,
  'aria-label': ariaLabel = '地球',
  ...props
}: GlobeProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotionPreference()
  const markers = React.useRef(new Set<MarkerEntry>())
  const arcs = React.useRef(new Set<ArcEntry>())
  const angles = React.useRef(toAngles(location ?? defaultLocation))
  const target = React.useRef<{ phi: number; theta: number } | null>(null)
  const drag = React.useRef<{ x: number; y: number } | null>(null)
  const velocity = React.useRef(0)
  const wake = React.useRef(() => {})

  const latest = React.useRef({ hue, spinning: false, rotationSpeed })
  latest.current = {
    hue,
    spinning: autoRotate && !location && reducedMotion === false,
    rotationSpeed,
  }

  const context = React.useMemo<GlobeContextValue>(() => {
    function add<T>(entries: Set<T>, entry: T) {
      entries.add(entry)
      wake.current()
      return () => {
        entries.delete(entry)
        wake.current()
      }
    }
    return {
      addMarker: (marker) => add(markers.current, marker),
      addArc: (arc) => add(arcs.current, arc),
    }
  }, [])

  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    // cobe wraps its canvas in another element, so React must not own the canvas
    const canvas = document.createElement('canvas')
    canvas.className = 'block size-full'
    canvas.setAttribute('aria-hidden', 'true')
    host.append(canvas)

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    const colors = createColorReader(host)
    let size = host.clientWidth
    let visible = true
    let frame = 0
    let last = 0
    let dirty = true

    const getAppearance = (): Partial<COBEOptions> => {
      const palette = HUE_PALETTES[latest.current.hue]
      return {
        baseColor: colors.read('var(--glaze-n50)'),
        mapColor: colors.read(palette[500]),
        markerColor: colors.read(palette[700]),
        arcColor: colors.read(palette[700]),
        markers: Array.from(markers.current, (marker) => ({
          location: marker.location,
          size: marker.size,
          color: marker.hue ? colors.read(HUE_PALETTES[marker.hue][700]) : undefined,
        })),
        arcs: Array.from(arcs.current, (arc) => ({
          from: arc.from,
          to: arc.to,
          color: arc.hue ? colors.read(HUE_PALETTES[arc.hue][700]) : undefined,
        })),
      }
    }

    const globe = createGlobe(canvas, {
      width: size,
      height: size,
      devicePixelRatio: pixelRatio,
      phi: angles.current.phi,
      theta: angles.current.theta,
      dark: 0,
      diffuse: 1,
      // Unlit: flat colors match the flat surfaces around it in both themes
      shading: 0,
      mapSamples: 14000,
      mapBrightness: 3,
      mapFade: 0.35,
      markerElevation: ELEVATION,
      arcHeight: 0.25,
      arcWidth: 0.5,
      glowColor: [1, 1, 1],
      ...(getAppearance() as Pick<COBEOptions, 'baseColor' | 'markerColor'>),
    })

    const render = (now: number) => {
      const elapsed = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      const current = angles.current
      const goal = target.current
      let moving = false

      if (goal && !drag.current) {
        // Turns the short way around
        const turn = Math.atan2(Math.sin(goal.phi - current.phi), Math.cos(goal.phi - current.phi))
        const tilt = goal.theta - current.theta
        const ease = reducedMotion ? 1 : 1 - Math.exp(-elapsed * 5)
        current.phi += turn * ease
        current.theta += tilt * ease
        moving = Math.abs(turn) + Math.abs(tilt) > 0.001
        if (!moving) target.current = null
      } else if (!drag.current) {
        if (Math.abs(velocity.current) > 0.01) {
          current.phi += velocity.current * elapsed
          velocity.current *= Math.exp(-elapsed * 3)
          moving = true
        }
        if (latest.current.spinning) {
          current.phi += toRadians(latest.current.rotationSpeed) * elapsed
          moving = true
        }
      }

      globe.update({
        phi: current.phi,
        theta: current.theta,
        // Resizing clears the canvas, so only touch it when something changed
        ...(dirty ? { width: size, height: size, ...getAppearance() } : {}),
      })
      dirty = false

      for (const { element, location: place } of markers.current) {
        if (!element) continue
        const point = project(place, current.phi, current.theta)
        element.style.transform = `translate(${point.x * size}px, ${point.y * size}px)`
        element.style.opacity = point.depth > 0.12 ? '1' : '0'
      }

      frame = visible && moving ? requestAnimationFrame(render) : 0
      if (!frame) last = 0
    }

    const start = () => {
      if (!frame && visible) frame = requestAnimationFrame(render)
    }
    const refresh = () => {
      dirty = true
      start()
    }
    wake.current = refresh
    start()
    // The land texture decodes after the first frame
    const firstPaint = window.setTimeout(refresh, 120)

    const resizeObserver = new ResizeObserver(() => {
      size = host.clientWidth
      refresh()
    })
    resizeObserver.observe(host)

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    visibility.observe(host)

    // Theme and accent classes change the variables the colors come from
    const themeObserver = new MutationObserver(refresh)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] })

    return () => {
      wake.current = () => {}
      cancelAnimationFrame(frame)
      window.clearTimeout(firstPaint)
      resizeObserver.disconnect()
      visibility.disconnect()
      themeObserver.disconnect()
      colors.dispose()
      globe.destroy()
      host.replaceChildren()
    }
  }, [reducedMotion])

  const locationKey = location?.join(',')
  React.useEffect(() => {
    target.current = locationKey ? toAngles(locationKey.split(',').map(Number) as GlobeLocation) : null
    wake.current()
  }, [locationKey])

  React.useEffect(() => {
    wake.current()
  }, [hue, autoRotate, rotationSpeed])

  return (
    <GlobeContext.Provider value={context}>
      <div
        data-slot="globe"
        className={cn('relative aspect-square w-full max-w-md select-none', className)}
        {...props}
      >
        <div
          ref={hostRef}
          data-slot="globe-canvas"
          role="img"
          aria-label={ariaLabel}
          className={cn('absolute inset-0', interactive && 'cursor-grab touch-pan-y active:cursor-grabbing')}
          onPointerDown={(event) => {
            if (!interactive || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = { x: event.clientX, y: event.clientY }
            target.current = null
            velocity.current = 0
          }}
          onPointerMove={(event) => {
            const previous = drag.current
            if (!previous) return
            // The surface follows the pointer: half a turn across the globe's own width
            const turn = ((event.clientX - previous.x) / event.currentTarget.clientWidth) * Math.PI
            const tilt = ((event.clientY - previous.y) / event.currentTarget.clientHeight) * Math.PI
            angles.current.phi += turn
            angles.current.theta = Math.min(Math.max(angles.current.theta + tilt, -MAX_TILT), MAX_TILT)
            velocity.current = Math.min(Math.max(turn * 60, -4), 4)
            drag.current = { x: event.clientX, y: event.clientY }
            wake.current()
          }}
          onPointerUp={() => {
            drag.current = null
            if (reducedMotion) velocity.current = 0
            wake.current()
          }}
          onPointerCancel={() => {
            drag.current = null
            wake.current()
          }}
        />
        <div data-slot="globe-markers" className="pointer-events-none absolute inset-0 overflow-hidden">
          {children}
        </div>
      </div>
    </GlobeContext.Provider>
  )
}

export interface GlobeMarkerProps extends React.ComponentProps<'div'> {
  /** Where the dot sits */
  location: GlobeLocation
  /** Dot size relative to the globe */
  size?: number
  /** Color of the dot; the globe's `hue` when omitted */
  hue?: Hue
}

/** Dot on the surface. What is inside, such as GlobeLabel, follows it and fades out on the far side. */
export function GlobeMarker({ location, size = 0.03, hue, className, ...props }: GlobeMarkerProps) {
  const { addMarker } = useGlobe()
  const ref = React.useRef<HTMLDivElement>(null)
  const [latitude, longitude] = location

  React.useEffect(
    () => addMarker({ location: [latitude, longitude], size, hue, element: ref.current }),
    [addMarker, latitude, longitude, size, hue],
  )

  return (
    // The outer element is moved by the globe, so the inner one is free to be styled
    <div ref={ref} className="absolute top-0 left-0 size-0 opacity-0 transition-opacity duration-200">
      <div data-slot="globe-marker" className={cn('absolute', className)} {...props} />
    </div>
  )
}

export interface GlobeArcProps {
  from: GlobeLocation
  to: GlobeLocation
  /** Color of the line; the globe's `hue` when omitted */
  hue?: Hue
}

/** Curved line between two places. Drawn on the globe, so it renders no element. */
export function GlobeArc({ from, to, hue }: GlobeArcProps) {
  const { addArc } = useGlobe()
  const [fromLatitude, fromLongitude] = from
  const [toLatitude, toLongitude] = to

  React.useEffect(
    () => addArc({ from: [fromLatitude, fromLongitude], to: [toLatitude, toLongitude], hue }),
    [addArc, fromLatitude, fromLongitude, toLatitude, toLongitude, hue],
  )
  return null
}

/** Name above a GlobeMarker. */
export function GlobeLabel({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="globe-label"
      className={cn(
        'absolute bottom-2 left-0 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-glaze-n0 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-glaze-n900 shadow-glaze-overlay',
        className,
      )}
      {...props}
    />
  )
}
```
