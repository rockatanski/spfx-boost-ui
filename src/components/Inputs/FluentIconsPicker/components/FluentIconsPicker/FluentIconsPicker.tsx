/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent, Tag, TagPicker, TagPickerGroup } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { FluentIconRenderer } from '@/components/Display'

import { FluentIconsPickerList } from '../FluentIconsPickerList/FluentIconsPickerList'
import { FluentIconsPickerProps, FluentIconsPickerSlots } from './FluentIconsPicker.types'
import { useFluentIconsPicker } from './useFluentIconsPicker'
import { useFluentIconsPickerInnerStyles, useFluentIconsPickerStyles } from './useFluentIconsPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/** Searchable picker over all Fluent UI icons. The value is the icon name, which FluentIconRenderer can render. */
export const FluentIconsPicker: ForwardRefComponent<FluentIconsPickerProps> = React.forwardRef((props, ref) => {
    const state = useFluentIconsPicker(props, ref)
    useFluentIconsPickerStyles(state)
    const classes = useFluentIconsPickerInnerStyles()

    assertSlots<FluentIconsPickerSlots>(state)

    const { selectedIcon } = state

    return (
        <TagPicker {...state.tagPickerProps}>
            <state.root>
                <TagPickerGroup aria-label={boostUiStrings.FluentIconsPicker.selectedLabel}>
                    {selectedIcon && (
                        <Tag key={selectedIcon} value={selectedIcon} media={{ className: classes.tagMedia, children: <FluentIconRenderer iconName={selectedIcon} /> }}>
                            {selectedIcon}
                        </Tag>
                    )}
                </TagPickerGroup>
                <state.input />
            </state.root>
            <state.list>{state.open && <FluentIconsPickerList query={state.query} iconTypes={state.iconTypes} />}</state.list>
        </TagPicker>
    )
})

FluentIconsPicker.displayName = 'FluentIconsPicker'
