import type { Combobox, ComponentState, Slot } from '@fluentui/react-components'
import { SpSelectProps } from '../../../SpPickers/utils/useSpSelect'

export type ColumnSelectOption = {
  /** Field id */
  id: string;
  /** TypeAsString, e.g. 'Text', 'User', 'Lookup' */
  type: string;
  /** Internal name */
  name: string;
  title: string;
}

export type SpColumnSelectSlots = {
  /** The Combobox */
  root: NonNullable<Slot<typeof Combobox>>;
}

export type SpColumnSelectProps = SpSelectProps<ColumnSelectOption> & {
  /** Id of the list */
  listId: string;
  /** Only columns of this view */
  viewId?: string;
  /**
   * Additional select properties.
   * 'Id', 'Title', 'InternalName', 'TypeAsString' are always fetched
   */
  select?: string[];
  /** OData filter */
  filter?: string;
  /** Custom filter function on the raw field info */
  customFilter?: (item: any) => boolean; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export type SpColumnSelectState = ComponentState<SpColumnSelectSlots> & {
  /** Loaded columns (filtered by the typed text), undefined while loading */
  options: ColumnSelectOption[] | undefined;
}
