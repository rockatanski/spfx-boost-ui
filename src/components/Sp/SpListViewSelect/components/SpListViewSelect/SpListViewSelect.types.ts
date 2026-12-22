import type { Combobox, ComponentState, Slot } from '@fluentui/react-components'
import { SpSelectProps } from '../../../SpPickers/utils/useSpSelect'

export type ListViewSelectOption = {
  /** View id */
  id: string;
  title: string;
}

export type SpListViewSelectSlots = {
  /** The Combobox */
  root: NonNullable<Slot<typeof Combobox>>;
}

export type SpListViewSelectProps = SpSelectProps<ListViewSelectOption> & {
  /** Id of the list */
  listId: string;
  /** OData filter */
  filter?: string;
  /**
   * Additional select properties.
   * 'Id', 'Title' are always fetched
   */
  select?: string[];
}

export type SpListViewSelectState = ComponentState<SpListViewSelectSlots> & {
  /** Loaded views (filtered by the typed text), undefined while loading */
  options: ListViewSelectOption[] | undefined;
}
