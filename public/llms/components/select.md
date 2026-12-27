# Select

> Dropdown select control with option groups and search.

- Install: `npx shadcn@latest add @glaze/select`
- Import from: `@/components/ui/select`
- Exports: `Select`, `SelectFilterProvider`, `useSelectFilter`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectList`, `SelectInput`, `SelectClear`, `SelectEmpty`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`
- Built on: `@base-ui/react/select` ([Base UI docs](https://base-ui.com/react/components/select.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/input`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/select.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/select-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: 'US East · Virginia', description: 'Low latency 12ms' },
  { value: 'cn-bj', label: 'US Central · Iowa', description: 'Active-active primary' },
  { value: 'ap-sg', label: 'Asia Pacific · Singapore', description: 'Dedicated line' },
]

export function Example() {
  const [region, setRegion] = React.useState('cn-sh')
  return (
    <Select items={REGIONS} value={region} onValueChange={(v) => v && setRegion(v)}>
      <SelectTrigger aria-label="Node region">
        <SelectValue placeholder="Select region" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          {REGIONS.slice(0, 2).map((item) => (
            <SelectItem key={item.value} value={item.value} description={item.description}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>International</SelectLabel>
          <SelectItem value="ap-sg" description="Dedicated line">
            Asia Pacific · Singapore
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
```

## Examples

### Sizes and white surface

Apply size and surface to SelectTrigger; use surface="white" on the gray page background.

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: 'US East · Virginia' },
  { value: 'ap-sg', label: 'Asia Pacific · Singapore' },
]

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <Select items={REGIONS} defaultValue="cn-sh">
        <SelectTrigger aria-label="Node region" size="sm" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={REGIONS} defaultValue="ap-sg">
        <SelectTrigger aria-label="Node region" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
```

### Disabled

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Select
        defaultValue="standard"
        items={[
          { value: 'standard', label: 'Standard NVMe storage' },
          { value: 'ultra', label: 'Turbo RAID-10 (sold out)' },
        ]}
      >
        <SelectTrigger aria-label="Storage type">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="standard">Standard NVMe storage</SelectItem>
          <SelectItem value="ultra" disabled>
            Turbo RAID-10 (sold out)
          </SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="locked" items={[{ value: 'locked', label: 'Default cluster' }]}>
        <SelectTrigger aria-label="Cluster">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="locked">Default cluster</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
```

### Controlled

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const ENVS = [
  { value: 'dev', label: 'Development' },
  { value: 'prod', label: 'Production' },
]

export function Example() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex flex-col gap-3">
      <Select items={ENVS} value={env} onValueChange={(v) => v && setEnv(v)}>
        <SelectTrigger aria-label="Environment">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ENVS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button size="sm" onClick={() => setEnv('dev')}>Use dev</Button>
    </div>
  )
}
```

### Custom value and trigger alignment

Pass a render function to SelectValue for custom display, and set alignItemWithTrigger on SelectContent to align the selected item with the trigger.

```tsx
import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusDot } from '@/components/ui/status-dot'

const OPTIONS = [
  { value: 'normal', label: 'Healthy', status: 'normal' as const },
  { value: 'warning', label: 'High load', status: 'warning' as const },
  { value: 'error', label: 'Degraded', status: 'error' as const },
]

export function Example() {
  const [status, setStatus] = React.useState('normal')
  return (
    <Select items={OPTIONS} value={status} onValueChange={(v) => v && setStatus(v)}>
      <SelectTrigger aria-label="Status">
        <SelectValue>
          {(val: string | null) => {
            const found = OPTIONS.find((item) => item.value === val)
            return found ? (
              <span className="inline-flex items-center gap-2">
                <StatusDot status={found.status} size="sm" />
                <span>{found.label}</span>
              </span>
            ) : (
              'Select status'
            )
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger>
        {OPTIONS.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <span className="inline-flex items-center gap-2">
              <StatusDot status={item.status} size="sm" />
              <span>{item.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
```

### Search inside the dropdown

Wrap the Select in SelectFilterProvider and put options in SelectList; use label on SelectItem to add searchable text such as an airport code.

```tsx
import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CITY_GROUPS = [
  {
    label: 'China',
    items: [
      { value: 'sha', label: 'Shanghai', code: 'SHA' },
      { value: 'bjs', label: 'Beijing', code: 'BJS' },
      { value: 'can', label: 'Guangzhou', code: 'CAN' },
      { value: 'szx', label: 'Shenzhen', code: 'SZX' },
      { value: 'ctu', label: 'Chengdu', code: 'CTU' },
    ],
  },
  {
    label: 'Overseas',
    items: [
      { value: 'tyo', label: 'Tokyo', code: 'TYO' },
      { value: 'sin', label: 'Singapore', code: 'SIN' },
      { value: 'lon', label: 'London', code: 'LON' },
    ],
  },
]

const CITIES = CITY_GROUPS.flatMap((group) => group.items)

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider autoHighlight>
        <Select items={CITIES} defaultValue="sha">
          <SelectTrigger aria-label="Departure city">
            <SelectValue placeholder="Select a city" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="Search cities" placeholder="City or airport code" />
            <SelectEmpty>No matching city</SelectEmpty>
            <SelectList>
              {CITY_GROUPS.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectLabel>{group.label}</SelectLabel>
                    {group.items.map((city) => (
                      <SelectItem
                        key={city.value}
                        value={city.value}
                        label={`${city.label} ${city.code}`}
                      >
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </React.Fragment>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}
```

### Keep the query in multiple mode

Picking an option clears the query by default; cancel that change in onValueChange to keep it.

```tsx
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectInput,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const LANGUAGES = [
  { value: 'zh', label: 'Chinese' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'es', label: 'Spanish' },
]

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider
        onValueChange={(_query, details) => {
          if (details.isItemPress) details.cancel()
        }}
      >
        <Select multiple items={LANGUAGES} defaultValue={['zh', 'en']}>
          <SelectTrigger aria-label="Subtitle languages">
            <SelectValue placeholder="Select languages" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="Search languages" placeholder="Search languages" />
            <SelectEmpty>No matching language</SelectEmpty>
            <SelectList>
              {LANGUAGES.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}
```

## When to Use & Alternatives

- Single or multiple selection from fixed options, collapsed afterward with the result shown on the trigger
- Form fields such as status, country, role, or sort order
- Longer lists: wrap it in SelectFilterProvider to add a search box at the top of the dropdown

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md) | Typing directly into the field to find an option, or multi-select tags (ComboboxTagInput) |
| [Listbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/listbox.md) | Options that stay visible on the page and are not submitted with a form |
| [Autocomplete](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md) | Allowing arbitrary user text outside the suggestion list |
| [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md) | 2–4 short options that are faster to click inline |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | Items execute actions or commands instead of selecting a form value |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter / ↓` | Open the option list |
| `↑ / ↓` | Highlight the previous or next option |
| `Enter` | Select the highlighted option and close the list. In multiple mode, toggle the option and keep the list open |
| `Esc` | Close the list and keep the current selection |
| `A–Z` | Filter the open list inside SelectFilterProvider |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Select

No props.

### SelectFilterProvider

Also takes the props of [Base UI Select.FilterProvider](https://base-ui.com/react/components/select.md).

### useSelectFilter

Hook; see the examples above.

### SelectTrigger

Also takes the props of [Base UI Select.Trigger](https://base-ui.com/react/components/select.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | Height: sm 32px, md 40px |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### SelectValue

Also takes the props of [Base UI Select.Value](https://base-ui.com/react/components/select.md).

### SelectContent

Also takes the props of [Base UI Select.Popup](https://base-ui.com/react/components/select.md), [Base UI Select.Positioner](https://base-ui.com/react/components/select.md). Narrowed as `React.ComponentProps<typeof BaseSelect.Popup>, Pick< React.ComponentProps<typeof BaseSelect.Positioner>, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'alignItemWithTrigger' >`.

### SelectList

Also takes the props of [Base UI Select.List](https://base-ui.com/react/components/select.md).

### SelectInput

Also takes the props of [Base UI Select.Input](https://base-ui.com/react/components/select.md). Narrowed as `Omit<React.ComponentProps<typeof BaseSelect.Input>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Goes on the input shell |

### SelectClear

Also takes the props of [Base UI Select.Clear](https://base-ui.com/react/components/select.md).

### SelectEmpty

Also takes the props of [Base UI Select.Empty](https://base-ui.com/react/components/select.md).

### SelectItem

Also takes the props of [Base UI Select.Item](https://base-ui.com/react/components/select.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description?` | `React.ReactNode` | — | Extra line of info below the option label |

### SelectGroup

Also takes the props of [Base UI Select.Group](https://base-ui.com/react/components/select.md).

### SelectLabel

Also takes the props of [Base UI Select.GroupLabel](https://base-ui.com/react/components/select.md).

### SelectSeparator

Also takes the props of [Base UI Select.Separator](https://base-ui.com/react/components/select.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the dropdown list is open |
| `data-highlighted` | Present on the keyboard- or pointer-highlighted item |
| `data-selected` | Present on the currently selected item |
| `data-starting-style` | Present on the initial enter animation frame |
| `data-ending-style` | Present on the final exit animation frame |

### CSS Variables

- `--transform-origin`
- `--anchor-width`
