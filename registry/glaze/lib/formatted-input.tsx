import * as React from 'react'
import { Input as BaseInput } from '@base-ui/react/input'
import { mergeProps } from '@base-ui/react/merge-props'

type BaseInputProps = React.ComponentProps<typeof BaseInput>

export interface ValueInputControl {
  /** Goes on the element people type in: id, labels, state attributes and Field's focus handling */
  inputProps: Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name'>
  /** Current clean value */
  value: string
  /** The value fails `getError` and nobody is typing in it */
  invalid: boolean
  /** Changes the value the way typing would */
  setValue: (value: string) => void
  /** Hidden input with the clean value; render it next to the visible one, in a positioned element */
  carrier: React.ReactElement
}

export interface ValueInputProps
  extends Omit<BaseInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'render' | 'children' | 'style'> {
  style?: React.CSSProperties
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, eventDetails: BaseInput.ChangeEventDetails) => void
  /** Message for a filled value that is wrong or unfinished. Blocks submitting and shows in Field's error */
  getError?: (value: string) => string | undefined
  /** Draws the visible control */
  children: (control: ValueInputControl, state: BaseInput.State) => React.ReactNode
}

/** Sets the value the way typing does, so React and Field see a change event. */
function changeInputValue(input: HTMLInputElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

/**
 * Input whose visible text differs from its value, such as `6222 0212` for `62220212`.
 * A hidden input carries the clean value for forms and Field; `children` draws what people see.
 */
export function ValueInput({
  value: valueProp,
  defaultValue = '',
  onValueChange,
  getError,
  children,
  ...props
}: ValueInputProps) {
  const carrierRef = React.useRef<HTMLInputElement>(null)
  const visibleRef = React.useRef<HTMLInputElement | null>(null)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const [focused, setFocused] = React.useState(false)
  const value = valueProp ?? uncontrolledValue
  const error = (value && getError?.(value)) || ''

  React.useEffect(() => {
    carrierRef.current?.setCustomValidity(error)
  }, [error])

  /** Field reads the value from the event, so hand it the hidden input's. */
  function asCarrierEvent<Event extends React.SyntheticEvent>(event: Event) {
    return Object.create(event, { currentTarget: { value: carrierRef.current } }) as never
  }

  return (
    <BaseInput
      {...props}
      ref={carrierRef}
      value={value}
      onValueChange={(next, eventDetails) => {
        onValueChange?.(next, eventDetails)
        if (!eventDetails.isCanceled) setUncontrolledValue(next)
      }}
      render={(
        {
          ref,
          name,
          value: _value,
          onChange,
          onFocus,
          onBlur,
          onKeyDown,
          required,
          autoFocus,
          ...inputProps
        }: React.ComponentProps<'input'>,
        state,
      ) => (
        <>
          {children(
            {
              value,
              invalid: error !== '' && !focused,
              setValue: (next) => {
                if (carrierRef.current && next !== carrierRef.current.value) {
                  changeInputValue(carrierRef.current, next)
                }
              },
              inputProps: {
                ...inputProps,
                autoFocus,
                'aria-required': required || undefined,
                ref: visibleRef,
                onFocus: (event) => {
                  setFocused(true)
                  onFocus?.(asCarrierEvent(event))
                },
                onBlur: (event) => {
                  setFocused(false)
                  onBlur?.(asCarrierEvent(event))
                },
                onKeyDown: (event) => {
                  onKeyDown?.(event.key === 'Enter' ? asCarrierEvent(event) : (event as never))
                },
              },
              carrier: (
                <input
                  ref={ref}
                  name={name}
                  value={value}
                  onChange={onChange}
                  required={required}
                  disabled={state.disabled}
                  tabIndex={-1}
                  aria-hidden
                  autoComplete="off"
                  // The browser and Field focus this one when the form is incomplete
                  onFocus={() => visibleRef.current?.focus()}
                  className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
                />
              ),
            },
            state,
          )}
        </>
      )}
    />
  )
}

/** Points several refs at the same element. */
export function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }
  }
}

interface TextFormat {
  /** Reduces what was typed or pasted to the characters that count */
  parse: (text: string) => string
  /** Lays the value out for reading, such as in groups of four */
  format: (value: string) => string
}

export interface FormattedControlProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange'>,
    TextFormat {
  /** Handed over by ValueInput */
  control: ValueInputControl
}

/** Visible half of a ValueInput. Formats while typing and keeps the caret where it was. */
export function FormattedControl({ control, parse, format, ref, ...props }: FormattedControlProps) {
  // An input method needs its own unfinished text left alone
  const [composition, setComposition] = React.useState<string | null>(null)
  const { inputProps, value, setValue, invalid } = control

  function commit(input: HTMLInputElement, inputType?: string) {
    const caret = input.selectionStart ?? input.value.length
    let kept = parse(input.value.slice(0, caret)).length
    let next = parse(input.value)
    // Deleting a space the format put there deletes the character next to it instead
    if (next === value && inputType === 'deleteContentBackward' && kept > 0) {
      next = next.slice(0, kept - 1) + next.slice(kept)
      kept -= 1
    } else if (next === value && inputType === 'deleteContentForward') {
      next = next.slice(0, kept) + next.slice(kept + 1)
    }

    const text = format(next)
    let position = kept < next.length ? 0 : text.length
    while (position < text.length && parse(text.slice(0, position)).length < kept) position += 1
    input.value = text
    input.setSelectionRange(position, position)
    // Last, because the new value may move focus to the next input
    setValue(next)
  }

  return (
    <input
      {...mergeProps<'input'>(inputProps, props)}
      {...(invalid && { 'data-invalid': '', 'aria-invalid': true })}
      ref={mergeRefs(inputProps.ref, ref)}
      value={composition ?? format(value)}
      onChange={(event) => {
        const native = event.nativeEvent as InputEvent
        if (native.isComposing) setComposition(event.currentTarget.value)
        else commit(event.currentTarget, native.inputType)
      }}
      onCompositionStart={(event) => setComposition(event.currentTarget.value)}
      onCompositionEnd={(event) => {
        setComposition(null)
        commit(event.currentTarget)
      }}
    />
  )
}

export interface FormattedInputProps
  extends Omit<ValueInputProps, 'children' | 'className'>,
    Pick<React.ComponentProps<'input'>, 'className'>,
    TextFormat {}

/** Text input that formats while typing. The value holds only what `parse` keeps. */
export function FormattedInput({ parse, format, className, ...props }: FormattedInputProps) {
  return (
    <ValueInput {...props}>
      {(control) => (
        <>
          <FormattedControl control={control} parse={parse} format={format} className={className} />
          {control.carrier}
        </>
      )}
    </ValueInput>
  )
}
