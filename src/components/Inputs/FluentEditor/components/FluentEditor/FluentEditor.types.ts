import type * as React from 'react'
import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import type { IEditor } from 'roosterjs-content-model-types'

export type FluentEditorSlots = {
  /** Outer frame with border, ribbon and editor */
  root: NonNullable<Slot<'div'>>;
  /** The contentEditable area. Gets the native props (id, aria-*, placeholder, …) */
  editor: NonNullable<Slot<'div'>>;
}

export type FluentEditorOnChangeData = {
  /** The editor content as HTML ('' when empty) */
  value: string;
}

export type FluentEditorSize = 'small' | 'medium' | 'large'

export type FluentEditorProps = Omit<ComponentProps<Partial<FluentEditorSlots>, 'editor'>, 'value' | 'defaultValue' | 'onChange' | 'size'> & {
  /** HTML content, controlled */
  value?: string;
  /** HTML content, uncontrolled (initial content) */
  defaultValue?: string;
  /** Called when the content changes (on blur, on focus and after ribbon actions). `ev` is null for ribbon actions */
  onChange?: (ev: React.SyntheticEvent | Event | null, data: FluentEditorOnChangeData) => void;
  /** Watermark text when the editor is empty */
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  /** Focus the editor on mount */
  focusOnInit?: boolean;
  /** Show the ribbon inside the frame instead of as a popup under the editor */
  ribbonInline?: boolean;
  /** Ribbon position when `ribbonInline` is set */
  ribbonPosition?: 'top' | 'bottom';
  /** Show the formatting ribbon (hidden when disabled or read-only) */
  showRibbon?: boolean;
  /** Font size, padding and minimum height, like the Fluent UI v9 Input (12, 14 and 16px). @default 'medium' */
  size?: FluentEditorSize;
}

export type FluentEditorState = ComponentState<FluentEditorSlots> &
  Required<Pick<FluentEditorProps, 'ribbonInline' | 'ribbonPosition' | 'size'>> & {
  /** The roosterjs editor instance */
  editorInstance: React.MutableRefObject<IEditor | null>;
  /** The contentEditable element (target of the popup ribbon) */
  editorElementRef: React.RefObject<HTMLDivElement>;
  /** Current HTML content */
  value: string | undefined;
  /** Reads the editor content and calls onChange when it changed */
  handleChange: (ev?: React.SyntheticEvent | Event | null) => void;
  hasFocus: boolean;
  invalid: boolean;
  /** Ribbon visible (showRibbon && !disabled && !readOnly) */
  showRibbon: boolean;
  /** Popup ribbon open (only when not inline) */
  ribbonOpen: boolean;
  setRibbonOpen: (open: boolean) => void;
  /** Ref of the popup ribbon, used to keep it open while it has focus */
  ribbonRef: React.RefObject<HTMLDivElement>;
}

/** Font size per editor size, in pt as the ribbon and the HTML use it: 12, 14 and 16px */
export const FontSizeOption: Record<FluentEditorSize, string> = {
  small: '9pt',
  medium: '10.5pt',
  large: '12pt',
}
