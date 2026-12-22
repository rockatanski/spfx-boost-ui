import type { ComponentProps, ComponentState, Slot, Spinner, SpinnerProps } from '@fluentui/react-components'

export type ListboxSpinnerSlots = {
  /** The Spinner */
  root: NonNullable<Slot<typeof Spinner>>;
}

export type ListboxSpinnerProps = ComponentProps<ListboxSpinnerSlots> & Pick<SpinnerProps, 'size' | 'label' | 'labelPosition' | 'appearance'>

export type ListboxSpinnerState = ComponentState<ListboxSpinnerSlots>
