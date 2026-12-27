import type { IFolderInfo } from '@pnp/sp/folders'
import type { IListInfo } from '@pnp/sp/lists'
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

/**
 * Raw list info of the SharePoint REST API, as passed to `customFilter`.
 * Only the properties that are always fetched are always set, all others need to be in `select`.
 */
export type SpListInfo = Pick<IListInfo, 'Id' | 'Title' | 'BaseTemplate' | 'Hidden'> & Partial<Omit<IListInfo, 'BaseType' | 'RootFolder'>> & {
  /** 0 = list, 1 = document library */
  BaseType: number;
  RootFolder: Pick<IFolderInfo, 'ServerRelativeUrl'> & Partial<IFolderInfo>;
  ParentWeb: { ServerRelativeUrl: string };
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
  /** Custom filter function on the raw list info: `IListInfo` of PnPjs (add the properties it reads to `select`) */
  customFilter?: (item: SpListInfo) => boolean;
}

export type SpListSelectState = ComponentState<SpListSelectSlots> & {
  /** Loaded lists (filtered by the typed text), undefined while loading */
  options: ListSelectOption[] | undefined;
}
