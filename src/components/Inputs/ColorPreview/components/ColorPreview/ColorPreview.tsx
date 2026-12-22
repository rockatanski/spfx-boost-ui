/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { ColorPreviewProps, ColorPreviewSlots } from './ColorPreview.types'
import { useColorPreview } from './useColorPreview'
import { useColorPreviewStyles } from './useColorPreviewStyles.styles'

/** Color swatch with a title or a hex input. Accepts solid colors and CSS gradients. */
export const ColorPreview: ForwardRefComponent<ColorPreviewProps> = React.forwardRef((props, ref) => {
    const state = useColorPreview(props, ref)
    useColorPreviewStyles(state)

    assertSlots<ColorPreviewSlots>(state)

    return (
        <state.root>
            <state.swatch />
            {state.label && <state.label />}
            {state.hexInput && <state.hexInput />}
        </state.root>
    )
})

ColorPreview.displayName = 'ColorPreview'
