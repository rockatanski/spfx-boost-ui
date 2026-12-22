/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent, mergeClasses } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { AnglePickerProps, AnglePickerSlots } from './AnglePicker.types'
import { useAnglePicker } from './useAnglePicker'
import { useAnglePickerStyles, useAnglePickerInnerStyles } from './useAnglePickerStyles.styles'

/** Round dial for an angle (0 to 359°), e.g. the direction of a gradient. Keyboard: arrows (±step), PageUp/PageDown (±15), Home, End. */
export const AnglePicker: ForwardRefComponent<AnglePickerProps> = React.forwardRef((props, ref) => {
    const state = useAnglePicker(props, ref)
    useAnglePickerStyles(state)
    const classes = useAnglePickerInnerStyles()

    assertSlots<AnglePickerSlots>(state)

    const { size, minorTickStep, majorTickEvery, marks, showTicks, showLabels, showThumbLine } = state

    return (
        <state.root>
            <state.dial>
                {showTicks && (
                    <div style={{ position: 'relative', width: size, height: size }}>
                        {Array.from({ length: Math.floor(360 / minorTickStep) }, (_, i) => i * minorTickStep).map((deg) => (
                            <div key={deg} className={mergeClasses(classes.tick, deg % majorTickEvery === 0 && classes.tickMajor)} style={{ ['--angle' as string]: `${deg}deg` }} />
                        ))}
                    </div>
                )}
                {showLabels && marks.map((mark) => (
                    <div key={mark} className={classes.thumbContainer} style={{ ['--fui-AnglePicker__thumb--angle' as string]: `${mark}deg` }}>
                        <div className={mergeClasses(classes.angleLabel, showTicks && classes.angleLabelInset)} style={{ ['--fui-AnglePicker__label--angle' as string]: `${mark}deg` }}>
                            <div className={classes.angleLabelText}>{mark}</div>
                        </div>
                    </div>
                ))}
                <div className={classes.thumbContainer}>
                    <div className={classes.thumb} />
                    {showThumbLine && <div className={classes.thumbLine} />}
                </div>
            </state.dial>
            {state.input && <state.input />}
        </state.root>
    )
})

AnglePicker.displayName = 'AnglePicker'
