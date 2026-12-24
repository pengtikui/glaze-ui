# LifeIntakeFormBlock

> Patient Intake Form — A three-part check-in form for clinic visits.

- Body map
- Pain scale
- Progress by section

- Install: `npx shadcn@latest add @glaze/life-intake-form-block`
- Import: `import { LifeIntakeFormBlock } from '@/components/blocks/life-intake-form-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-intake-form-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-intake-form-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeIntakeFormBlock } from '@/components/blocks/life-intake-form-block'

export function Example() {
  return <LifeIntakeFormBlock />
}
```

## Props

### LifeIntakeFormBlock

Also takes the props of [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form). Narrowed as `Omit<React.ComponentProps<'form'>, 'title' \| 'onSubmit'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Patient check-in'` | Form title |
| `clinic?` | `string` | `'Elm Street Clinic'` | Clinic name shown under the title |
| `symptoms?` | `string[]` | `DEFAULT_SYMPTOMS` | Symptom options to tick |
| `allergies?` | `string[]` | `DEFAULT_ALLERGIES` | Allergy options offered in the combobox |
| `conditions?` | `string[]` | `DEFAULT_CONDITIONS` | Chronic condition options; the last one means none of the others |
| `onSubmit?` | `(answers: IntakeAnswers) => void` | — | Called with the answers when the form is submitted with every required field filled |

### Types

**`IntakeAnswers`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `phone` | `string` | Yes | — |
| `birthday` | `Date \| null` | Yes | — |
| `gender` | `string \| null` | Yes | — |
| `area` | `BodyArea \| null` | Yes | Body part picked on the figure |
| `symptoms` | `string[]` | Yes | Ticked entries of the `symptoms` options |
| `pain` | `number \| null` | Yes | 0 is no pain, 10 the worst |
| `since` | `string \| null` | Yes | Time the symptoms started, `HH:mm` |
| `allergies` | `string[]` | Yes | Picked entries of the `allergies` options |
| `conditions` | `string[]` | Yes | Ticked entries of the `conditions` options |
| `notes` | `string` | Yes | Medication the patient is taking, free text |

- `BodyArea` = `'head' \| 'chest' \| 'belly' \| 'arms' \| 'legs'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [checkbox-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md), [combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [fieldset](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/fieldset.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [phone-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/phone-field.md), [radio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio.md), [radio-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [time-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/time-field.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
