import type { ComponentProps, ComponentState, Input, InputProps, Slot } from '@fluentui/react-components'
import type { SpUrlType } from '@/utilities/Sp/Types/SpFields.types'

export type SpUrlInputSlots = {
  /** Wrapper around both fields */
  root: NonNullable<Slot<'div'>>;
  /** Field for the address */
  url: NonNullable<Slot<typeof Input>>;
  /** Field for the display text (hidden with showDescription={false}) */
  description?: Slot<typeof Input>;
}

export type SpUrlInputOnChangeData = {
  /** The hyperlink, null when the URL and the description are empty */
  value: SpUrlType | null;
}

/**
 * Value of a SharePoint Hyperlink column: address and display text in two Fluent UI v9 Inputs.
 */
export type SpUrlInputProps = Omit<ComponentProps<Partial<SpUrlInputSlots>>, 'defaultValue' | 'onChange'> & {
  /** Hyperlink, controlled */
  value?: SpUrlType | null;
  /** Hyperlink, uncontrolled */
  defaultValue?: SpUrlType | null;
  onChange?: (ev: React.ChangeEvent<HTMLInputElement>, data: SpUrlInputOnChangeData) => void;
  /**
   * Show the field for the display text
   * @default true
   */
  showDescription?: boolean;
  /** Size of both fields */
  size?: InputProps['size'];
  /** Appearance of both fields */
  appearance?: InputProps['appearance'];
  disabled?: boolean;
  required?: boolean;
}

export type SpUrlInputState = ComponentState<SpUrlInputSlots>
