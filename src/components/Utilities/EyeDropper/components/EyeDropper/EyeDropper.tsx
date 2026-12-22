/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { EyeDropperProps, EyeDropperSlots } from './EyeDropper.types'
import { useEyeDropper } from './useEyeDropper'
import { useEyeDropperStyles } from './useEyeDropperStyles.styles'

/** Button that picks a color from anywhere on the screen (EyeDropper API, Chrome and Edge). Renders nothing in other browsers. */
export const EyeDropper: ForwardRefComponent<EyeDropperProps> = React.forwardRef((props, ref) => {
    const state = useEyeDropper(props, ref)
    useEyeDropperStyles(state)

    assertSlots<EyeDropperSlots>(state)

    return state.supported ? <state.root /> : null
})

EyeDropper.displayName = 'EyeDropper'
