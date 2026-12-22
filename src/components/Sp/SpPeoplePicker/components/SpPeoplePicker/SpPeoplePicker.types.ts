import { PrincipalType, PrincipalSource } from '@pnp/sp/types'
import { SpUserType } from '@/utilities'
import { SpTagPickerProps, SpTagPickerSlots, SpTagPickerState } from '../../../SpPickers/utils/useSpTagPicker'

export type SpPeoplePickerSlots = SpTagPickerSlots

/** `optionValue` of onOptionSelect is the user's id (or sip when it has no id yet) */
export type SpPeoplePickerProps = SpTagPickerProps<SpUserType> & {
  /**
   * @default PrincipalType.User
   */
  principalType?: PrincipalType;
  /**
   * @default PrincipalSource.All
   */
  principalSource?: PrincipalSource;
  /**
   * Suggestions shown before typing
   * @default 'people'
   */
  suggestionsType?: 'none' | 'people' | 'siteGroups' | 'tokens';
}

export type SpPeoplePickerState = SpTagPickerState<SpUserType> & {
  /**
   * Options shown in the popup (suggestions before typing, search results after), without selected users.
   * undefined while loading
   */
  options: SpUserType[] | undefined;
  /** Text shown when there are no options */
  emptyText: string;
}
