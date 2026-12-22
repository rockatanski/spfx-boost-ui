import { SpTagPickerProps, SpTagPickerSlots, SpTagPickerState } from '../../../SpPickers/utils/useSpTagPicker'

/**
 * SiteId: id of the site collection
 * WebId: id of the web
 */
export type SpSitePickerItem = {
  Title: string;
  Path: string;
  SiteId: string;
  WebId?: string;
  SiteLogo?: string;
  Description?: string;
}

export type SpSitePickerSlots = SpTagPickerSlots

/** `optionValue` of onOptionSelect is the site url (Path) */
export type SpSitePickerProps = SpTagPickerProps<SpSitePickerItem>

export type SpSitePickerState = SpTagPickerState<SpSitePickerItem> & {
  /**
   * Options shown in the popup (current and followed sites before typing, search results after), without selected sites.
   * undefined while loading
   */
  options: SpSitePickerItem[] | undefined;
  /** Text shown when there are no options */
  emptyText: string;
}
