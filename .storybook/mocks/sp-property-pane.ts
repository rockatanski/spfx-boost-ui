/** Storybook stand-in for @microsoft/sp-property-pane (CustomPropertyPane only runs inside SPFx) */
export enum PropertyPaneFieldType { Custom = 1 }
export type IPropertyPaneField<T> = { type: number; targetProperty: string; properties: T };
export type IPropertyPaneCustomFieldProps = any;
