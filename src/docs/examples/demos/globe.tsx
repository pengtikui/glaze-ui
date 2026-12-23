import * as React from 'react'
import { Globe, GlobeArc, GlobeLabel, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'
import { SegmentedControl } from '@/components/ui/segmented-control'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const OFFICES = [
  { id: 'shanghai', name: '上海', location: [31.23, 121.47] as [number, number] },
  { id: 'singapore', name: '新加坡', location: [1.35, 103.82] as [number, number] },
  { id: 'dubai', name: '迪拜', location: [25.2, 55.27] as [number, number] },
  { id: 'berlin', name: '柏林', location: [52.52, 13.4] as [number, number] },
]

const CITIES: Record<string, GlobeLocation> = {
  北京: [39.9, 116.4],
  东京: [35.68, 139.69],
  悉尼: [-33.87, 151.21],
  伦敦: [51.51, -0.13],
}

const HUB: GlobeLocation = [22.3, 113.92]
const ROUTES: { id: string; to: GlobeLocation }[] = [
  { id: 'tokyo', to: [35.55, 139.78] },
  { id: 'sydney', to: [-33.95, 151.18] },
  { id: 'dubai', to: [25.25, 55.36] },
  { id: 'frankfurt', to: [50.03, 8.57] },
]

function GlobeHeroDemo() {
  return (
    <Globe aria-label="四个办公室的位置" className="max-w-sm">
      {OFFICES.map((office) => (
        <GlobeMarker key={office.id} location={office.location}>
          <GlobeLabel>{office.name}</GlobeLabel>
        </GlobeMarker>
      ))}
    </Globe>
  )
}

function GlobeLocationDemo() {
  const [city, setCity] = React.useState('北京')

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <SegmentedControl
        aria-label="城市"
        options={Object.keys(CITIES).map((name) => ({ value: name, label: name }))}
        value={city}
        onValueChange={setCity}
      />
      <Globe
        location={CITIES[city]}
        aria-label={`${city}的位置`}
        className="max-w-80"
      >
        <GlobeMarker location={CITIES[city]} size={0.05}>
          <GlobeLabel>{city}</GlobeLabel>
        </GlobeMarker>
      </Globe>
    </div>
  )
}

function GlobeArcsDemo() {
  return (
    <Globe
      hue="aqua"
      defaultLocation={[15, 105]}
      autoRotate={false}
      aria-label="从香港出发的四条航线"
      className="max-w-sm"
    >
      <GlobeMarker location={HUB} size={0.05} />
      {ROUTES.map(({ id, to }) => (
        <React.Fragment key={id}>
          <GlobeArc from={HUB} to={to} />
          <GlobeMarker location={to} />
        </React.Fragment>
      ))}
    </Globe>
  )
}

export const GLOBE_DEMOS: Record<string, ComponentDemoGroup> = {
  globe: {
    hero: {
      minHeight: 440,
      render: () => <GlobeHeroDemo />,
      code: `import { Globe, GlobeLabel, GlobeMarker } from '@/components/ui/globe'

const OFFICES = [
  { id: 'shanghai', name: '上海', location: [31.23, 121.47] as [number, number] },
  { id: 'singapore', name: '新加坡', location: [1.35, 103.82] as [number, number] },
  { id: 'dubai', name: '迪拜', location: [25.2, 55.27] as [number, number] },
  { id: 'berlin', name: '柏林', location: [52.52, 13.4] as [number, number] },
]

export function Example() {
  return (
    <Globe aria-label="四个办公室的位置" className="max-w-sm">
      {OFFICES.map((office) => (
        <GlobeMarker key={office.id} location={office.location}>
          <GlobeLabel>{office.name}</GlobeLabel>
        </GlobeMarker>
      ))}
    </Globe>
  )
}`,
    },
    examples: [
      {
        id: 'location',
        title: '转到某地',
        description: 'location 变化时地球转过去，并停下自转。',
        minHeight: 460,
        render: () => <GlobeLocationDemo />,
        code: `import * as React from 'react'
import { Globe, GlobeLabel, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'
import { SegmentedControl } from '@/components/ui/segmented-control'

const CITIES: Record<string, GlobeLocation> = {
  北京: [39.9, 116.4],
  东京: [35.68, 139.69],
  悉尼: [-33.87, 151.21],
  伦敦: [51.51, -0.13],
}

export function Example() {
  const [city, setCity] = React.useState('北京')

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <SegmentedControl
        aria-label="城市"
        options={Object.keys(CITIES).map((name) => ({ value: name, label: name }))}
        value={city}
        onValueChange={setCity}
      />
      <Globe
        location={CITIES[city]}
        aria-label={\`\${city}的位置\`}
        className="max-w-80"
      >
        <GlobeMarker location={CITIES[city]} size={0.05}>
          <GlobeLabel>{city}</GlobeLabel>
        </GlobeMarker>
      </Globe>
    </div>
  )
}`,
      },
      {
        id: 'arcs',
        title: '航线',
        minHeight: 420,
        render: () => <GlobeArcsDemo />,
        code: `import * as React from 'react'
import { Globe, GlobeArc, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'

const HUB: GlobeLocation = [22.3, 113.92]
const ROUTES: { id: string; to: GlobeLocation }[] = [
  { id: 'tokyo', to: [35.55, 139.78] },
  { id: 'sydney', to: [-33.95, 151.18] },
  { id: 'dubai', to: [25.25, 55.36] },
  { id: 'frankfurt', to: [50.03, 8.57] },
]

export function Example() {
  return (
    <Globe
      hue="aqua"
      defaultLocation={[15, 105]}
      autoRotate={false}
      aria-label="从香港出发的四条航线"
      className="max-w-sm"
    >
      <GlobeMarker location={HUB} size={0.05} />
      {ROUTES.map(({ id, to }) => (
        <React.Fragment key={id}>
          <GlobeArc from={HUB} to={to} />
          <GlobeMarker location={to} />
        </React.Fragment>
      ))}
    </Globe>
  )
}`,
      },
    ],
  },
}
