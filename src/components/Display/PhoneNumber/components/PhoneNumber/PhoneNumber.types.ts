import type { ComponentProps, ComponentState, Slot, Text } from '@fluentui/react-components'
import type { CountryFlag } from '../../../../Inputs/CountryPicker'

export type PhoneNumberSlots = {
  root: NonNullable<Slot<'div'>>;
  /** Flag of the country of the number (not rendered when unknown) */
  flag?: Slot<typeof CountryFlag>;
  /** The number */
  text: NonNullable<Slot<typeof Text>>;
}

export type PhoneNumberProps = ComponentProps<Partial<PhoneNumberSlots>> & {
  /** Phone number, ideally international (+49 …) */
  value: string;
}

export type PhoneNumberState = ComponentState<PhoneNumberSlots>
