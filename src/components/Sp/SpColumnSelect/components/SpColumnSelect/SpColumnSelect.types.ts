import type { IFieldInfo } from '@pnp/sp/fields'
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

/** Properties that only some column types have. PnPjs returns them, but they are missing in its `IFieldInfo` */
export type SpColumnTypeInfo = {
  /** Lookup, User, Taxonomy: several values allowed */
  AllowMultipleValues?: boolean;
  /** Lookup: id of the list the values come from */
  LookupList?: string;
  /** Lookup: internal name of the shown column */
  LookupField?: string;
  /** Lookup: id of the web of the lookup list */
  LookupWebId?: string;
  IsRelationship?: boolean;
  /** Lookup: id of the primary lookup column, set for additional (dependent) columns */
  PrimaryFieldId?: string | null;
  RelationshipDeleteBehavior?: number;
  /** User: 0 = people only, 1 = people and groups */
  SelectionMode?: number;
  /** User: id of the SharePoint group the users come from, 0 = all users */
  SelectionGroup?: number;
  AllowDisplay?: boolean;
  Presence?: boolean;
  /** Choice: 0 = dropdown, 1 = radio buttons */
  EditFormat?: number;
  /** Choice: own values allowed */
  FillInChoice?: boolean;
  /** Text */
  MaxLength?: number;
  /** Note */
  AllowHyperlink?: boolean;
  AppendOnly?: boolean;
  NumberOfLines?: number;
  RestrictedMode?: boolean;
  RichText?: boolean;
  /** Number, Currency */
  MinimumValue?: number;
  MaximumValue?: number;
  CurrencyLocaleId?: number;
  /** DateTime: 0 = date only, 1 = date and time. Url: 0 = hyperlink, 1 = image */
  DisplayFormat?: number;
  DateTimeCalendarType?: number;
  FriendlyDisplayFormat?: number;
  /** Calculated */
  Formula?: string;
  OutputType?: number;
  DateFormat?: number;
  /** Computed */
  EnableLookup?: boolean;
  /** Taxonomy: id of the term store */
  SspId?: string;
  /** Taxonomy: id of the term set */
  TermSetId?: string;
  /** Taxonomy: id of the term the selection starts at */
  AnchorId?: string;
}

/**
 * Raw field info of the SharePoint REST API, as passed to `customFilter`.
 * Only 'Id', 'Title', 'InternalName', 'TypeAsString' are always set, all other properties need to be in `select`.
 */
export type SpColumnInfo = Pick<IFieldInfo, 'Id' | 'Title' | 'InternalName' | 'TypeAsString'> & Partial<IFieldInfo> & SpColumnTypeInfo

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
  /** Custom filter function on the raw field info: `IFieldInfo` of PnPjs plus the properties of single column types, e.g. LookupList, TermSetId (add them to `select`) */
  customFilter?: (item: SpColumnInfo) => boolean;
}

export type SpColumnSelectState = ComponentState<SpColumnSelectSlots> & {
  /** Loaded columns (filtered by the typed text), undefined while loading */
  options: ColumnSelectOption[] | undefined;
}
