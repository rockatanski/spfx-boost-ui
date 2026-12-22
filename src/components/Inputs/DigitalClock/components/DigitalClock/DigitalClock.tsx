/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent} from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { DigitalClockProvider } from '../../context/DigitalClockContext'

import { useDigitalClock } from './useDigitalClock'

import { DigitalClockProps, DigitalClockSlots } from './DigitalClock.types'
import { useDigitalClockStyles } from './useDigitalClockStyles.styles'

export const DigitalClock: ForwardRefComponent<DigitalClockProps> = React.forwardRef((props, ref) => {

    const state = useDigitalClock(props, ref)
    
    useDigitalClockStyles(state)

    assertSlots<DigitalClockSlots>(state)

    return (
        <DigitalClockProvider value={state.contextValues}>
            <state.root>
                <state.sections />
                {(state.showNowButton || state.showClearButton) && <state.divider />}
                {state.showNowButton && <state.nowButton />}
                {state.showClearButton &&<state.clearButton />}
            </state.root>
        </DigitalClockProvider>
    )
})
DigitalClock.displayName = 'DigitalClock'
