/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { assertSlots, ForwardRefComponent, Popover, PopoverSurface, PopoverTrigger} from '@fluentui/react-components'

import { GraphPersonaProps, GraphPersonaSlots, InternalGraphPersonaSlots } from './GraphPersona.types'
import { useGraphPersona } from './useGraphPersona'
import { useGraphPersonaStyles } from './useGraphPersonaStyles.styles'

export const GraphPersona: ForwardRefComponent<GraphPersonaProps> = React.forwardRef((props, ref)  => {

    const state = useGraphPersona(props, ref)

    useGraphPersonaStyles(state)

    assertSlots<GraphPersonaSlots & InternalGraphPersonaSlots>(state)
    
    return (
        (state.graphPersonaCard === null || state.root === null) ? 
            <state.root/> 
            :
            <state.popover>
                <state.popoverTrigger>
                    <state.root/>
                </state.popoverTrigger>
                <state.popoverSurface>
                    <state.graphPersonaCard/>
                </state.popoverSurface>
            </state.popover>
    )
})

GraphPersona.displayName = 'GraphPersona'
