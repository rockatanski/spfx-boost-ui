/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Spinner, Tag, TagPicker, TagPickerGroup } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'
import { TagMultipleRegular, TagRegular } from '@fluentui/react-icons'

import { SpTaxonomyPickerTree } from '../TaxonomyTree/SpTaxonomyPickerTree'

import type { SpTaxonomyPickerProps, SpTaxonomyPickerSlots } from './SpTaxonomyPicker.types'
import { useSpTaxonomyPicker } from './useSpTaxonomyPicker'
import { useSpTaxonomyPickerInnerStyles, useSpTaxonomyPickerStyles } from './useSpTaxonomyPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/**
 * Picker for terms of a SharePoint term set (managed metadata), shown as a tree.
 */
export const SpTaxonomyPicker: ForwardRefComponent<SpTaxonomyPickerProps> = React.forwardRef((props, ref) => {
  const state = useSpTaxonomyPicker(props, ref as React.Ref<HTMLDivElement>)
  useSpTaxonomyPickerStyles(state)
  const classes = useSpTaxonomyPickerInnerStyles()
  assertSlots<SpTaxonomyPickerSlots>(state)

  if (state.root.expandIcon === undefined) {
    state.root.expandIcon = state.multiselect ? <TagMultipleRegular /> : <TagRegular />
  }

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpTaxonomyPicker.selectedLabel}>
          {state.selectedOptions.map(term => (
            <Tag key={term.id} shape="rounded" value={term.id} dismissible={state.dismissible} {...state.tag}>
              {term.label}
            </Tag>
          ))}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {state.mode === 'loading'
          ? <Spinner size="extra-small" className={classes.spinner} />
          : <SpTaxonomyPickerTree state={state} language={state.language} />}
      </state.list>
    </TagPicker>
  )
})

SpTaxonomyPicker.displayName = 'SpTaxonomyPicker'
