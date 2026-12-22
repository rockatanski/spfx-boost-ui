/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent} from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { LoopScrollInternalSlots, LoopScrollProps, LoopScrollSlots } from './LoopScroll.types'
import { useLoopScroll } from './useLoopScroll'
import { useLoopScrollStyles } from './useLoopScrollStyles.styles'

export const LoopScroll: ForwardRefComponent<LoopScrollProps> = React.forwardRef((props, ref) => {
    const state = useLoopScroll(props, ref)
    useLoopScrollStyles(state)

    assertSlots<LoopScrollSlots & LoopScrollInternalSlots>(state)
    
    return (
        <state.root>
            {Array(state.surroundingBackup)
                .fill(null)
                .map((item, index) => (
                    <div key={'before-' + index} className={'infinite-scrollarea-before'}>{props.children}</div>
            ))}
            <state.content>
                {props.children}
            </state.content>
            {Array(state.surroundingBackup)
                .fill(null)
                .map((item, index) => (
                    <div key={'after-' + index} className={'infinite-scrollarea-after'}>{props.children}</div>
            ))}       
        </state.root>
    )
})

LoopScroll.displayName = 'LoopScroll'
