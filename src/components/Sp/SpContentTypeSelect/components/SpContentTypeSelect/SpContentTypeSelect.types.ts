import type { IContentTypeInfo } from '@pnp/sp/content-types'
import type { Combobox, ComponentState, Slot } from '@fluentui/react-components'
import { SpSelectProps } from '../../../SpPickers/utils/useSpSelect'

export type ContentTypeSelectOption = {
  /** Content type id (StringId), e.g. '0x0100…' */
  id: string;
  /** Name of the content type */
  title: string;
}

/**
 * Raw content type info of the SharePoint REST API, as passed to `customFilter`.
 * Only 'StringId' and 'Name' are always set, all other properties need to be in `select`.
 */
export type SpContentTypeInfo = Pick<IContentTypeInfo, 'StringId' | 'Name'> & Partial<IContentTypeInfo>

export type SpContentTypeSelectSlots = {
  /** The Combobox */
  root: NonNullable<Slot<typeof Combobox>>;
}

export type SpContentTypeSelectProps = SpSelectProps<ContentTypeSelectOption> & {
  /** Content types of this list. If not set, the content types of the current web are loaded */
  listId?: string;
  /**
   * Additional select properties.
   * 'StringId', 'Name' are always fetched
   */
  select?: string[];
  /** OData filter, e.g. 'Sealed eq false' to leave out sealed content types like Folder */
  filter?: string;
  /** Custom filter function on the raw content type info: `IContentTypeInfo` of PnPjs (add the properties it reads to `select`) */
  customFilter?: (item: SpContentTypeInfo) => boolean;
}

export type SpContentTypeSelectState = ComponentState<SpContentTypeSelectSlots> & {
  /** Loaded content types (filtered by the typed text), undefined while loading */
  options: ContentTypeSelectOption[] | undefined;
}
