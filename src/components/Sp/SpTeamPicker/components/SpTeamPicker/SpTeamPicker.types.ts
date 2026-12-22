import { SpTagPickerProps, SpTagPickerSlots, SpTagPickerState } from '../../../SpPickers/utils/useSpTagPicker'

export type SpTeamPickerItem = {
  id: string;
  displayName: string;
  [key: string]: unknown;
}

export type SpTeamPickerSlots = SpTagPickerSlots

/** Teams (Microsoft 365 groups). `optionValue` of onOptionSelect is the group id */
export type SpTeamPickerProps = SpTagPickerProps<SpTeamPickerItem>

export type SpTeamPickerState = SpTagPickerState<SpTeamPickerItem> & {
  /** Search results without the selected teams, undefined while searching */
  options: SpTeamPickerItem[] | undefined;
}
