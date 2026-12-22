/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { useGraphPersonaPopover } from './useGraphPersonaPopover'
import { useGraphPersonaPopoverStyles } from './useGraphPersonaPopoverStyles.styles'

import { GraphPersonaPopoverProps, GraphPersonaPopoverSlots } from './GraphPersonaPopover.types'

export const GraphPersonaPopover: ForwardRefComponent<GraphPersonaPopoverProps> = React.forwardRef((props, ref) => {
    const state = useGraphPersonaPopover(props)

    useGraphPersonaPopoverStyles(state)

    assertSlots<GraphPersonaPopoverSlots>(state)

    return (
        <state.popover>
            <state.popoverTrigger/>
            <state.popoverSurface>
                <state.persona />
            </state.popoverSurface>
        </state.popover>
    )
})

GraphPersonaPopover.displayName = 'GraphPersonaPopover'
