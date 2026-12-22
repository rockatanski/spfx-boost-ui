/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { assertSlots, type ForwardRefComponent } from '@fluentui/react-utilities'

import { GradientSliderInputProps, GradientSliderInputSlots } from './GradientSliderInput.types'
import { useGradientSliderInput } from './useGradientSliderInput'
import { useGradientSliderInputStyles } from './useGradientSliderInputStyles.styles'

export const GradientSliderInput: ForwardRefComponent<GradientSliderInputProps> = React.forwardRef((props, ref) => {
    const state = useGradientSliderInput(props, ref)

    useGradientSliderInputStyles(state)
    
    assertSlots<GradientSliderInputSlots>(state);

    return (
        <state.root>
            <state.input />
        </state.root>
    )
})
GradientSliderInput.displayName = 'GradientSliderInput'
