/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { ColorHexInputProps, ColorHexInputSlots } from './ColorHexInput.types'
import { useColorHexInput } from './useColorHexInput'
import { useColorHexInputStyles } from './useColorHexInputStyles.styles'

/** Text field for a hex color (#RGB, #RGBA, #RRGGBB, #RRGGBBAA) with live validation */
export const ColorHexInput: ForwardRefComponent<ColorHexInputProps> = React.forwardRef((props, ref) => {
    const state = useColorHexInput(props, ref)
    useColorHexInputStyles(state)

    assertSlots<ColorHexInputSlots>(state)

    return <state.root />
})

ColorHexInput.displayName = 'ColorHexInput'
