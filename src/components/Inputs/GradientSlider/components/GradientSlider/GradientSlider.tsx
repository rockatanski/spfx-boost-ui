/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { assertSlots, type ForwardRefComponent } from '@fluentui/react-utilities'

import { useGradientSlider,  } from './useGradientSlider'
import { GradientSliderProps, GradientSliderSlots } from './GradientSlider.types'
import { useGradientSliderStyles } from './useGradientSliderStyles.styles'

export const GradientSlider: ForwardRefComponent<GradientSliderProps> = React.forwardRef((props, ref) => {
    const state = useGradientSlider(props, ref)

    useGradientSliderStyles(state)

    assertSlots<GradientSliderSlots>(state)

    return (
        <state.root>
            <state.rail />
            {state.thumbs}
            <state.pointer />
        </state.root>
    )
})
GradientSlider.displayName = 'GradientSlider'
