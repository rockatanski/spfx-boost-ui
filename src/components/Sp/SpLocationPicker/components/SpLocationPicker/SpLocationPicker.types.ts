import { SpMeetingLocationType } from '@/utilities/Sp/Types/SpMeetingLocation.types'
import { SpTagPickerProps, SpTagPickerSlots, SpTagPickerState } from '../../../SpPickers/utils/useSpTagPicker'

export type SpLocationPickerSlots = SpTagPickerSlots

/**
 * One location (selectedOptions has max. one entry).
 * `optionValue` of onOptionSelect is the LocationUri ('custom' for free text)
 */
export type SpLocationPickerProps = Omit<SpTagPickerProps<SpMeetingLocationType>, 'multiselect' | 'maxCount'>

export type SpLocationPickerState = SpTagPickerState<SpMeetingLocationType> & {
  /** Rooms and places found by the search, plus the typed text as custom location. undefined while loading */
  options: SpMeetingLocationType[] | undefined;
  /** Text shown when there are no options */
  emptyText: string;
}
