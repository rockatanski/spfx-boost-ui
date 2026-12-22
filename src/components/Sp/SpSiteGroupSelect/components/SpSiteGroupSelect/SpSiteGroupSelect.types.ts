import { SpComponentContextProps } from '@/services'
import type { ComponentProps, ComponentState, List, Slot } from '@fluentui/react-components'
import { OptionSelectHandler } from '@/utilities'

export type SpSiteGroupType = {
  Id: number;
  Title: string;
  AllowMembersEditMembership?: boolean;
  AllowRequestToJoinLeave?: boolean;
  AutoAcceptRequestToJoinLeave?: boolean;
  Description?: string;
  IsHiddenInUI?: boolean;
  LoginName?: string;
  OnlyAllowMembersViewMembership?: boolean;
  OwnerTitle?: string;
  PrincipalType?: number;
  RequestToJoinLeaveEmailSetting?: string;
}

export type SpSiteGroupSelectSlots = {
  /** The Fluent List with the groups */
  root: NonNullable<Slot<typeof List>>;
}

export type SpSiteGroupSelectProps = Omit<ComponentProps<SpSiteGroupSelectSlots>, 'selectedItems' | 'defaultSelectedItems' | 'onSelectionChange' | 'selectionMode'> & SpComponentContextProps & {
  /** Selected groups, controlled */
  selectedOptions?: SpSiteGroupType[];
  /** Selected groups, uncontrolled */
  defaultSelectedOptions?: SpSiteGroupType[];
  /** Called when a group is checked or unchecked. `optionValue` is the group id */
  onOptionSelect?: OptionSelectHandler<SpSiteGroupType>;
  /**
   * Allow more than one group
   * @default true
   */
  multiselect?: boolean;
}

export type SpSiteGroupSelectState = ComponentState<SpSiteGroupSelectSlots> & {
  /** Site groups, undefined while loading */
  groups: SpSiteGroupType[] | undefined;
}
