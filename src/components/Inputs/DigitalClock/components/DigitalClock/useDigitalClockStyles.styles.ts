import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'
import { DigitalClockSlots, DigitalClockState } from './DigitalClock.types'


export const digitalClockClassNames: SlotClassNames<DigitalClockSlots> = {
    root: 'fui-DigitalClock',
    sections: 'fui-DigitalClock__sections',
    divider: 'fui-DigitalClock__divider',
    nowButton: 'fui-DigitalClock__nowButton',
    clearButton: 'fui-DigitalClock__clearButton',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: tokens.spacingVerticalXS
    },
    sections: {
        display: 'flex', 
        height: '300px', 
        paddingTop: tokens.spacingVerticalS,
        paddingLeft: tokens.spacingVerticalS,
        paddingRight: tokens.spacingVerticalS,
        overflow: 'hidden',
    },
    divider: {
        height: '100%', 
        marginLeft: '0px',
        marginRight: '0px', 
        paddingBottom: tokens.spacingVerticalXS,
        flexGrow: 0
    },
    button: {
        fontWeight: 400,
        height: '30px'
    }
})

/**
 * Apply styling to the TimePicker slots based on the state
 */
 export const useDigitalClockStyles = (state: DigitalClockState): DigitalClockState => {
    const classes = useStyles()

    state.root.className = mergeClasses(
        digitalClockClassNames.root,
        classes.root,
        state.root.className,
    )
   
    state.sections.className = mergeClasses(
        digitalClockClassNames.sections,
        classes.sections,
        state.sections.className,
    )

    state.divider.className = mergeClasses(
        digitalClockClassNames.divider,
        classes.divider,
        state.divider.className
    )

    state.nowButton.className = mergeClasses(
        digitalClockClassNames.nowButton,
        classes.button,
        state.nowButton.className
    )

    state.clearButton.className = mergeClasses(
        digitalClockClassNames.clearButton,
        classes.button,
        state.clearButton.className
    )

    return state
}
