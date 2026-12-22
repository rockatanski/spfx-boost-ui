import { SpComponentContextProps } from '@/services'
import type * as React from 'react'
import type { ComponentProps, ComponentState, Slot, TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps, TagProps, TreeProps } from '@fluentui/react-components'

import { OpenChangeHandler, OptionSelectHandler } from '@/utilities'

export type TaxonomyPickerValue = {
  id: string;
  label: string;
}

export type SpTaxonomyPickerSlots = {
  /** The field (TagPickerControl) */
  root: NonNullable<Slot<typeof TagPickerControl>>;
  input: NonNullable<Slot<typeof TagPickerInput>>;
  /** Popup with the term tree */
  list: NonNullable<Slot<typeof TagPickerList>>;
}

export type SpTaxonomyPickerProps = Omit<ComponentProps<Partial<SpTaxonomyPickerSlots>>, 'onSelect'> &
  Pick<TagPickerProps, 'appearance' | 'size' | 'disabled' | 'positioning' | 'inline'> & SpComponentContextProps & {
  /** Id of the term set */
  termsetId: string;
  /** Label language, e.g. 'de-DE'. Defaults to the default label */
  language?: string;
  multiselect?: boolean;
  /** At least one term must stay selected */
  required?: boolean;
  /** Props of the selected tags */
  tag?: Pick<TagProps, 'appearance' | 'size' | 'shape'>;
  /** Selected terms, controlled */
  selectedOptions?: TaxonomyPickerValue[];
  /** Selected terms, uncontrolled */
  defaultSelectedOptions?: TaxonomyPickerValue[];
  /** Called when a term is checked or removed. `optionValue` is the term id */
  onOptionSelect?: OptionSelectHandler<TaxonomyPickerValue>;
  /** Popup open state, controlled */
  open?: boolean;
  /** Popup open state, uncontrolled */
  defaultOpen?: boolean;
  onOpenChange?: OpenChangeHandler;
}

/** State used by the term tree */
export type SpTaxonomyPickerTreeState = {
  terms: TermInfo[];
  termsetId: string;
  multiselect: boolean | undefined;
  checkedItems: string[];
  onCheckedChange: TreeProps['onCheckedChange'];
  openItems: TreeProps['openItems'];
  onTreeOpenChange: TreeProps['onOpenChange'];
}

export type SpTaxonomyPickerState = ComponentState<SpTaxonomyPickerSlots> & SpTaxonomyPickerTreeState & {
  tagPickerProps: Omit<TagPickerProps, 'children'>;
  selectedOptions: TaxonomyPickerValue[];
  mode: 'init' | 'loading' | 'loaded';
  /** Selected tags can be removed (not when required and only one is left) */
  dismissible: boolean;
  tag: SpTaxonomyPickerProps['tag'];
  language: string | undefined;
  inputRef: React.RefObject<HTMLInputElement>;
}

export type TermInfo = {
  childrenCount: number;
  descriptions: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  id: string;
  isAvailableForTagging: { setId: string, isAvailable: boolean }[];
  isDeprecated: boolean;
  labels: { name: string, isDefault: boolean, languageTag: string }[];
  children?: TermInfo[];
}

export type TermInfoLabel = {
  name: string,
  isDefault: boolean,
  languageTag: string
}
