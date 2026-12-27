# Form

> Form wrapper built on TanStack Form with validation and error feedback.

- Install: `npx shadcn@latest add @glaze/form`
- Import from: `@/components/ui/form`
- Exports: `createFormHook`, `createFormHookContexts`, `formOptions`, `revalidateLogic`, `useField`, `useForm`, `useStore`, `formatFormError`, `getFieldErrors`, `isFieldInvalid`, `useFormContext`, `useFormField`, `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `FormErrors`, `FormSubscribe`, `FormSubmit`, `FormReset`
- npm dependencies: `@base-ui/react`, `@tanstack/react-form`, `cn`
- Registry dependencies: `@glaze/alert`, `@glaze/button`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/form.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/form-demo.json

## Usage

```tsx
import {
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { project: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="project"
        validators={{
          onBlur: ({ value }) =>
            !value.trim()
              ? 'Enter a project slug'
              : !/^[a-z0-9-]+$/.test(value)
                ? 'Use only lowercase letters, numbers, and hyphens'
                : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Project slug</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="e.g. order-console"
              />
            </FormControl>
            <FormDescription>Lowercase letters, numbers, and hyphens</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>Create</FormSubmit>
    </Form>
  )
}
```

## Examples

### Async validation

Use onChangeAsync for remote validation, onChangeAsyncDebounceMs to debounce, and signal to abort stale requests.

```tsx
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input'

const RESERVED = new Set(['api', 'app', 'admin', 'www'])

export function Example() {
  const form = useForm({
    defaultValues: { subdomain: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="subdomain"
        validators={{
          onChange: ({ value }) =>
            value.length < 3 ? 'At least 3 characters' : undefined,
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value, signal }) => {
            await new Promise((r) => setTimeout(r, 450))
            if (signal.aborted) return undefined
            return RESERVED.has(value) ? `“${value}” is taken` : undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Subdomain</FormLabel>
            <InputGroup>
              <FormControl>
                <InputGroupInput
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </FormControl>
              <InputGroupAddon align="inline-end">
                <InputGroupText>.example.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FormMessage validatingText="Checking..." />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit disableWhenInvalid>Connect</FormSubmit>
    </Form>
  )
}
```

### Linked fields

Specify dependent fields with onChangeListenTo to revalidate whenever they change.

```tsx
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const form = useForm({
    defaultValues: { password: '', confirmPassword: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => (value.length < 8 ? 'Password must be at least 8 characters' : undefined),
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>New password</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field
        name="confirmPassword"
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) =>
            value !== fieldApi.form.getFieldValue('password')
              ? 'Passwords don’t match'
              : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Confirm password</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <FormSubmit disableWhenInvalid>Update password</FormSubmit>
    </Form>
  )
}
```

### Array fields

```tsx
import { PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: {
      env: [{ key: 'NODE_ENV', value: 'production' }],
    },
    onSubmit: ({ value }) => console.log(value.env),
  })

  return (
    <Form form={form}>
      <form.Field name="env" mode="array">
        {(arrayField) => (
          <div className="flex flex-col gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => arrayField.pushValue({ key: '', value: '' })}
            >
              <PlusIcon size={14} weight="bold" /> Add variable
            </Button>
            {arrayField.state.value.map((_, i) => (
              <div key={i} className="flex items-start gap-2">
                <form.Field
                  name={`env[${i}].key`}
                  validators={{ onBlur: ({ value }) => (!value ? 'Required' : undefined) }}
                >
                  {(subField) => (
                    <FormItem field={subField}>
                      <FormControl>
                        <Input
                          value={subField.state.value}
                          onBlur={subField.handleBlur}
                          onChange={(e) => subField.handleChange(e.target.value)}
                          placeholder="KEY"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                </form.Field>
                <form.Field name={`env[${i}].value`}>
                  {(subField) => (
                    <Input
                      value={subField.state.value}
                      onChange={(e) => subField.handleChange(e.target.value)}
                      placeholder="VALUE"
                    />
                  )}
                </form.Field>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => arrayField.removeValue(i)}
                >
                  <TrashIcon size={14} weight="bold" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </form.Field>
      <FormSubmit>Save</FormSubmit>
    </Form>
  )
}
```

### Nested fields and listeners

name supports nested paths such as compute.preset; use listeners.onChange to sync related fields.

```tsx
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Form, FormControl, FormItem, FormLabel, FormSubmit, useForm } from '@/components/ui/form'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

const PRESETS = {
  starter: { replicas: 1, autoScale: false },
  pro: { replicas: 3, autoScale: true },
  enterprise: { replicas: 8, autoScale: true },
}

const TEMPLATES = [
  { value: 'starter', label: 'Starter · 1 replica' },
  { value: 'pro', label: 'Pro · 3 replicas' },
  { value: 'enterprise', label: 'Enterprise · 8 replicas' },
]

export function Example() {
  const form = useForm({
    defaultValues: {
      compute: { preset: 'starter', replicas: 1, autoScale: false },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FieldSet>
        <FieldLegend>Compute</FieldLegend>
        <form.Field
          name="compute.preset"
          listeners={{
            onChange: ({ value, fieldApi }) => {
              const p = PRESETS[value as keyof typeof PRESETS]
              if (!p) return
              fieldApi.form.setFieldValue('compute.replicas', p.replicas)
              fieldApi.form.setFieldValue('compute.autoScale', p.autoScale)
            },
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel>Preset</FormLabel>
              <Select
                items={TEMPLATES}
                value={field.state.value}
                onValueChange={(val) => val && field.handleChange(val)}
              >
                <FormControl>
                  <SelectTrigger surface="white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {TEMPLATES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        </form.Field>
        <form.Field name="compute.replicas">
          {(field) => (
            <NumberField
              min={1}
              max={32}
              value={field.state.value}
              onValueChange={(v) => v !== null && field.handleChange(v)}
            >
              <NumberFieldScrubArea>
                <NumberFieldLabel>Replicas</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup surface="white" />
            </NumberField>
          )}
        </form.Field>
        <form.Field name="compute.autoScale">
          {(field) => (
            <Switch checked={field.state.value} onCheckedChange={field.handleChange} />
          )}
        </form.Field>
      </FieldSet>
      <FormSubmit>Apply</FormSubmit>
    </Form>
  )
}
```

### Revalidation timing

revalidateLogic switches validation to trigger on change after the first submit attempt.

```tsx
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  FormSubscribe,
  revalidateLogic,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const form = useForm({
    defaultValues: { channel: 'webhook' as 'webhook' | 'email', webhookUrl: '', email: '' },
    validationLogic: revalidateLogic({ mode: 'submit', modeAfterSubmission: 'change' }),
    validators: {
      onDynamic: ({ value }) => {
        if (value.channel === 'webhook' && !value.webhookUrl.startsWith('https://')) {
          return { fields: { webhookUrl: 'URL must start with https://' } }
        }
        if (value.channel === 'email' && !value.email.includes('@')) {
          return { fields: { email: 'Invalid email address' } }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field name="channel">
        {(field) => (
          <RadioGroup
            value={field.state.value}
            onValueChange={(v) => field.handleChange(v as 'webhook' | 'email')}
          >
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="webhook" />
              Webhook
            </label>
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="email" />
              Email
            </label>
          </RadioGroup>
        )}
      </form.Field>
      <FormSubscribe selector={(s) => s.values.channel}>
        {(channel) =>
          channel === 'webhook' ? (
            <form.Field name="webhookUrl">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>Webhook URL</FormLabel>
                  <FormControl>
                    <Input
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          ) : (
            <form.Field name="email">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>On-call email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          )
        }
      </FormSubscribe>
      <FormSubmit>Save</FormSubmit>
    </Form>
  )
}
```

### Server errors

Return { form, fields } from onSubmitAsync to display errors in FormErrors and each field FormMessage.

```tsx
import {
  Form,
  FormControl,
  FormErrors,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { username: 'admin' },
    validators: {
      onSubmitAsync: async ({ value }) => {
        if (value.username.toLowerCase() === 'admin') {
          return {
            form: 'Submission failed. Change the username and try again.',
            fields: { username: '“admin” is taken. Try another one.' },
          }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FormErrors />
      <form.Field name="username">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Admin username</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>Submit</FormSubmit>
    </Form>
  )
}
```

### Multiple submit buttons

Use onSubmitMeta to identify which submit button triggered the submission.

```tsx
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  formOptions,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const releaseFormOpts = formOptions({
  defaultValues: { version: 'v2.4.0', changelog: '' },
  onSubmitMeta: { action: 'publish' as 'draft' | 'publish' },
})

export function Example() {
  const form = useForm({
    ...releaseFormOpts,
    onSubmit: ({ value, meta }) => {
      console.log(meta.action, value)
    },
  })

  return (
    <Form form={form}>
      <form.Field name="version">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Version</FormLabel>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <form.Field name="changelog">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>Changelog</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>Publish</FormSubmit>
        <Button
          type="button"
          variant="secondary"
          onClick={() => void form.handleSubmit({ action: 'draft' })}
        >
          Save draft
        </Button>
      </div>
    </Form>
  )
}
```

### Complete example

```tsx
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const REGIONS = [{ value: 'cn-sh', label: 'China East · Shanghai' }]

export function Example() {
  const form = useForm({
    defaultValues: {
      service: 'edge-gateway',
      region: 'cn-sh',
      notes: '',
      tls: true,
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="service"
        validators={{ onChange: ({ value }) => (!value.trim() ? 'Enter a service name' : undefined) }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Service name</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <form.Field name="region">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>Region</FormLabel>
            <Select
              items={REGIONS}
              value={field.state.value}
              onValueChange={(val) => val && field.handleChange(val)}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {REGIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="notes">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>Notes</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Optional"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="tls">
        {(field) => (
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox
              checked={field.state.value}
              onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
            />
            Force HTTPS
          </label>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>Create service</FormSubmit>
        <FormReset>Reset</FormReset>
        <FormSubscribe selector={(state) => state.isDirty}>
          {(isDirty) => (isDirty ? <HueTag hue="sky" size="xs">Unsaved changes</HueTag> : null)}
        </FormSubscribe>
      </div>
    </Form>
  )
}
```

### Context hooks and error visibility

Read state with useFormField and useFormContext; control when errors appear with errorVisibility, and disable reset when unchanged using FormReset disableWhenPristine.

```tsx
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
  useFormContext,
  useFormField,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'

function FieldStatusBadge() {
  const { invalid } = useFormField()
  const form = useFormContext()
  return (
    <FormSubscribe selector={(s) => s.isDirty}>
      {(isDirty) => (
        <HueTag hue={invalid ? 'coral' : isDirty ? 'sky' : 'mint'} size="xs">
          {invalid ? 'Invalid' : isDirty && form ? 'Modified' : 'Unchanged'}
        </HueTag>
      )}
    </FormSubscribe>
  )
}

export function Example() {
  const form = useForm({
    defaultValues: { apiKey: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="apiKey"
        validators={{
          onChange: ({ value }) =>
            value.length < 8 || !value.startsWith('sk_') ? 'Must start with sk_ and be 8+ characters' : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field} errorVisibility="always">
            <div className="flex items-center justify-between">
              <FormLabel required>API key</FormLabel>
              <FieldStatusBadge />
            </div>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="sk_live_..."
              />
            </FormControl>
            <FormMessage showAll />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit disableWhenInvalid>Save key</FormSubmit>
        <FormReset disableWhenPristine>Reset</FormReset>
      </div>
    </Form>
  )
}
```

## When to Use & Alternatives

- Coordinate form submission, field-level error aggregation, and validation state alongside Field and FieldSet

| Alternative | When to Choose It Instead |
| --- | --- |
| [Field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md) | Wrapping a single control with a label and error message |
| [Questionnaire](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/questionnaire.md) | Showing one question at a time, each answered before the next |

## API Reference

### createFormHook

No props.

### createFormHookContexts

No props.

### formOptions

No props.

### revalidateLogic

No props.

### useField

Hook; see the examples above.

### useForm

Hook; see the examples above.

### useStore

Hook; see the examples above.

### formatFormError

No props.

### getFieldErrors

No props.

### isFieldInvalid

No props.

### useFormContext

Hook; see the examples above.

### useFormField

Hook; see the examples above.

### Form

Also takes the props of [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form). Narrowed as `Omit<React.ComponentProps<'form'>, 'onSubmit'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form?` | `AnyFormApi` | — | TanStack Form instance created with `useForm()` |
| `onSubmit?` | `React.SubmitEventHandler<HTMLFormElement>` | — | Optional submit event handler invoked alongside `form.handleSubmit()` |
| `noValidate?` | `boolean` | — | Disable native browser validation popups (defaults to `true` when `form` is provided) |

### FormItem

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `field?` | `AnyFieldApi` | — | TanStack Form field API from `<form.Field>` or `useField()` |
| `invalid?` | `boolean` | — | Manually override invalid state |
| `disabled?` | `boolean` | `false` | Mark the field group as disabled |
| `errorVisibility?` | `FormErrorVisibility` | `'touched'` | Control when validation errors become visible |

### FormLabel

Also takes the props of [`<label>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `required?` | `boolean` | `false` | Render a visual required indicator next to the label text |

### FormControl

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactElement<any>` | — | Single Glaze input/control element (e.g. Input, Textarea, Select) |

### FormDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### FormMessage

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `field?` | `AnyFieldApi` | — | Optional TanStack Form field override when rendered outside `<FormItem>` |
| `errorVisibility?` | `FormErrorVisibility` | `'touched'` | Control when validation errors become visible (used when `field` prop is passed directly) |
| `showAll?` | `boolean` | `false` | Join all error messages instead of showing only the first |
| `validatingText?` | `React.ReactNode` | — | Optional hint shown while an async field validator is pending |

### FormErrors

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form?` | `AnyFormApi` | — | Optional TanStack Form instance (defaults to nearest `<Form form={form}>`) |

### FormSubscribe

Also takes the props of `FormSubscribe` (this page).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form?` | `AnyFormApi` | — | Optional TanStack Form instance (defaults to nearest `<Form form={form}>`) |
| `selector` | `(state: AnyFormApi['state']) => TSelected` | — | Selector deriving the subscribed slice from `form.state` |
| `children` | `(state: TSelected) => React.ReactNode` | — | Render callback receiving the selected form state slice |

### FormSubmit

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md). Narrowed as `Omit<ButtonProps, 'form'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form?` | `AnyFormApi` | — | Optional TanStack Form instance (defaults to nearest `<Form form={form}>`) |
| `pendingText?` | `React.ReactNode` | — | Text shown while submitting; omit it to show a spinner that keeps the button width |
| `disableWhenInvalid?` | `boolean` | `false` | Also disable the submit button whenever `form.state.canSubmit` is false |

### FormReset

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md). Narrowed as `Omit<ButtonProps, 'form'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `form?` | `AnyFormApi` | — | Optional TanStack Form instance (defaults to nearest `<Form form={form}>`) |
| `disableWhenPristine?` | `boolean` | `false` | Disable the reset button when the form has no unsaved changes (`!isDirty`) |

### Types

**`FormFieldContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Base DOM id shared by label, control, description and error message |
| `controlId` | `string` | Yes | Control element id bound to FormLabel htmlFor |
| `descriptionId` | `string` | Yes | Description element id for aria-describedby |
| `messageId` | `string` | Yes | Error message element id for aria-describedby |
| `name` | `string` | Yes | TanStack Form field name |
| `field` | `AnyFieldApi` | No | Bound TanStack Form field API instance |
| `invalid` | `boolean` | Yes | Whether the field should display its invalid state |
| `isValidating` | `boolean` | Yes | Whether an async field validator is currently running |
| `errors` | `string[]` | Yes | Normalized error messages from the field's validation meta |
| `disabled` | `boolean` | Yes | Whether the field item is marked disabled |

**`FormParts`**

| Field | Type | Required |
| --- | --- | --- |
| `required` | `boolean` | No |
| `description` | `string` | No |
| `message` | `string` | No |

- `FormErrorVisibility` = `'touched' \| 'blurred' \| 'submitted' \| 'always'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present when validation fails (synced to FormItem, FormLabel, and FormControl children) |
| `data-valid` | Present when the field is touched and valid |
| `data-dirty` | Present when the field value differs from its default |
| `data-touched` | Present when the field has been touched or blurred |
| `data-validating` | Present while an async validator is running |
| `data-submitting` | Present on FormSubmit during async submission |
