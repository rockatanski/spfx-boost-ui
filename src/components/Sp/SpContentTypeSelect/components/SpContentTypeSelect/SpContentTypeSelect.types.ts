import type { Combobox, ComponentState, Slot } from '@fluentui/react-components'
import { SpSelectProps } from '../../../SpPickers/utils/useSpSelect'

export type ContentTypeSelectOption = {
  /** Content type id (StringId), e.g. '0x0100…' */
  id: string;
  /** Name of the content type */
  title: string;
}

export type SpContentTypeSelectSlots = {
  /** The Combobox */
  root: NonNullable<Slot<typeof Combobox>>;
}

export type SpContentTypeSelectProps = SpSelectProps<ContentTypeSelectOption> & {
  /** Content types of this list. If not set, the content types of the current web are loaded */
  listId?: string;
  /**
   * OData filter
   * @default 'Sealed eq false'
   */
  contentTypeFilter?: string;
  /** OData select */
  contentTypeSelect?: string;
}

export type SpContentTypeSelectState = ComponentState<SpContentTypeSelectSlots> & {
  /** Loaded content types (filtered by the typed text), undefined while loading */
  options: ContentTypeSelectOption[] | undefined;
}
