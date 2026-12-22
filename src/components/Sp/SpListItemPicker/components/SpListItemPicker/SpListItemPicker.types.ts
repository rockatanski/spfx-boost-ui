import { SpComponentContextProps } from '@/services'
import type * as React from 'react'
import type { ComponentProps, ComponentState, Slot, TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps } from '@fluentui/react-components'
import { OpenChangeHandler, OptionSelectHandler, SpListItemType } from '@/utilities'

export type SpListItemPickerSlots = {
  /** The field (TagPickerControl) */
  root: NonNullable<Slot<typeof TagPickerControl>>;
  input: NonNullable<Slot<typeof TagPickerInput>>;
  /** Popup with the search results */
  list: NonNullable<Slot<typeof TagPickerList>>;
}

export type SpListItemPickerProps = Omit<ComponentProps<Partial<SpListItemPickerSlots>>, 'onSelect'> &
  Pick<TagPickerProps, 'appearance' | 'size' | 'disabled' | 'positioning' | 'inline'> & SpComponentContextProps & {
  /** Id of the list to search */
  listId: string;
  /** Allow more than one item */
  multiselect?: boolean;
  /** Selected items (at least `ID`), controlled */
  selectedOptions?: SpListItemType[];
  /** Selected items (at least `ID`), uncontrolled */
  defaultSelectedOptions?: SpListItemType[];
  /** Called when an item is added or removed. `optionValue` is the item id */
  onOptionSelect?: OptionSelectHandler<SpListItemType>;
  /** Popup open state, controlled */
  open?: boolean;
  /** Popup open state, uncontrolled */
  defaultOpen?: boolean;
  onOpenChange?: OpenChangeHandler;
  /** Input placeholder when nothing is selected */
  placeholder?: string;
}

export type SpListItemPickerState = ComponentState<SpListItemPickerSlots> & {
  tagPickerProps: Omit<TagPickerProps, 'children'>;
  /** Selected items, with Title loaded from the list */
  selectedItems: SpListItemType[];
  /** Ids of selected items that were not found in the list */
  errorIds: string[];
  /** Search results without the selected items, undefined while loading */
  options: SpListItemType[] | undefined;
  query: string;
  onQueryChange: (ev: React.ChangeEvent<HTMLInputElement>) => void;
}
