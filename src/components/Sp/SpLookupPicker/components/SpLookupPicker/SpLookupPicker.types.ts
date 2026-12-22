import { SpLookupType } from '@/utilities'
import { SpTagPickerProps, SpTagPickerSlots, SpTagPickerState } from '../../../SpPickers/utils/useSpTagPicker'

export type SpLookupPickerSlots = SpTagPickerSlots

/** `optionValue` of onOptionSelect is the lookup id */
export type SpLookupPickerProps = SpTagPickerProps<SpLookupType> & {
  /**
   * Id of the lookup list
   */
  listId: string;
  /**
   * Field shown as the lookup value
   * @default "ID"
   */
  fieldname?: string;
}

export type SpLookupPickerState = SpTagPickerState<SpLookupType> & {
  /** Lookup values filtered by the typed text, without selected values. undefined while loading */
  options: SpLookupType[] | undefined;
}
