import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'

import { EyeDropperSlots, EyeDropperState } from './EyeDropper.types'

export const eyeDropperClassNames: SlotClassNames<EyeDropperSlots> = {
    root: 'fui-EyeDropper',
}

const useStyles = makeStyles({
    root: {
        minWidth: 'fit-content',
    },
})

/** Apply styling to the EyeDropper slots based on the state */
export const useEyeDropperStyles = (state: EyeDropperState): EyeDropperState => {
    const classes = useStyles()
    state.root.className = mergeClasses(eyeDropperClassNames.root, classes.root, state.root.className)
    return state
}
