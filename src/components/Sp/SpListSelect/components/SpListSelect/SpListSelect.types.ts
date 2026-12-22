import type { Combobox, ComponentState, Slot } from '@fluentui/react-components'
import { SpSelectProps } from '../../../SpPickers/utils/useSpSelect'

export type ListSelectOption = {
  id: string;
  baseTemplate?: number;
  title: string;
  /** Url of the list, relative to the web */
  url?: string;
  hidden?: boolean;
}

export type SpListSelectSlots = {
  /** The Combobox */
  root: NonNullable<Slot<typeof Combobox>>;
}

export type SpListSelectProps = SpSelectProps<ListSelectOption> & {
  /**
   * Additional select properties.
   * 'Id', 'Title', 'RootFolder/ServerRelativeUrl', 'ParentWeb/ServerRelativeUrl', 'BaseTemplate', 'BaseType', 'Hidden' are always fetched
   */
  select?: string[];
  /** OData filter */
  filter?: string;
  /** Custom filter function on the raw list info */
  customFilter?: (item: any) => boolean; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export type SpListSelectState = ComponentState<SpListSelectSlots> & {
  /** Loaded lists (filtered by the typed text), undefined while loading */
  options: ListSelectOption[] | undefined;
}
