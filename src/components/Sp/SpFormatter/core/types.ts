
export type SpFormatterContextValue = {
  ctx: {

  }
  row?: Record<string, any>;
  rowSchema?: Record<string, string>;  // Field name -> SharePoint type (e.g. { Link: 'URL', Author: 'User' })
  fieldMetaData?: Record<string, Record<string, any>>; // Field metadata for [!Field] (e.g. [!Title.DisplayName])
  currentFieldName?: string; // Name of the current field, for the type lookup
  me: string; // E-mail or SIP of the current user, for @me
  currentWeb: string; // URL of the current web, for @currentWeb
  now?: Date;
  rowIndex?: number;
  isSelected?: boolean;
  window?: Window; 
  timeZone?: string; // IANA time zone of the web, e.g. "Europe/Berlin"
  locale?: string; // e.g. "de-DE"
  /** Localized texts, e.g. Boolean displayValue */
  strings?: { yes?: string; no?: string };
  onAction?: ActionHandler;
  onEditFieldRenderer?: (fieldName: string, row: Record<string, any> | undefined, rowSchema: Record<string, string> | undefined, rowIndex: number | undefined, updateValue: (newValue: any) => void) => unknown;
  viewCf?: ViewFormatter; // JSON of the current view (e.g. row formatter)
  fieldCf?: FieldFormatter; // JSON of the current field (column formatter)
  // Loop variables of forEach
  [key: string]: any;
};

export type FormatterRowActionData = {
  action: 'defaultClick' | 'share' | 'delete' | 'editProps' | 'openContextMenu' | 'setValue' | 'executeFlow' | 'embed';
  actionParams?: string;
  actionInput?: Record<string, any>;
};

export type ActionHandler = (data: FormatterRowActionData, row: Record<string, any> | undefined, rowIndex: number | undefined) => void | Promise<void>;

// Type pointer function: (fieldName, subProperty?) => value
export type TypePointerFn = (rawValue: any, subProperty?: string, ctx?: SpFormatterContextValue, isCurrentField?: boolean) => any;

export type ViewFormatter = {
  additionalRowClass?: string | FieldFormatter;
  hideColumnHeader?: boolean;
  hideSelection?: boolean;
  rowClassTemplateId?: string;
  rowFormatter?: FieldFormatter;
  /** card formatter of the board formatting JSON (board-formatting.schema.json) */
  formatter?: FieldFormatter;
  /** board view: CustomFormatter of the view stores the card formatter here */
  kanbanProps?: {
    formatter?: FieldFormatter;
    hideSelection?: boolean;
    [key: string]: any;
  };
  tileProps?: {
    formatter: FieldFormatter;
    tileSize?: 'small' | 'medium' | 'large';
    fillHorizontally?: boolean;
    height?: number;
    width?: number;
    hideSelection?: boolean;
  };
};

export type FieldFormatter = {
  elmType?: string;
  attributes?: Record<string, any>;
  style?: Record<string, any>;
  children?: FieldFormatter[];
  inlineEditField?: string;
  txtContent?: string;
  customCardProps?: FormatterCustomCardProps;
  customRowAction?: {
    action: string;
    actionInput?: Record<string, any>;
    actionParams?: Record<string, any>;
  };
  defaultHoverField?: string;
} | {
  operands: any[];
  operator: string;
}

export type FormatterCustomCardProps = {
  openOnEvent: 'hover' | 'click';
  directionalHint?: 
    | 'topCenter' | 'topAutoEdge' | 'topLeftEdge' | 'topRightEdge'
    | 'bottomCenter' | 'bottomAutoEdge' | 'bottomLeftEdge' | 'bottomRightEdge'
    | 'leftCenter' | 'leftTopEdge' | 'leftBottomEdge'
    | 'rightCenter' | 'rightTopEdge' | 'rightBottomEdge';
  isBeakVisible?: boolean;
  beakStyle?: Record<string, string>;
  formatter: FieldFormatter; // JSON of the card content
};

