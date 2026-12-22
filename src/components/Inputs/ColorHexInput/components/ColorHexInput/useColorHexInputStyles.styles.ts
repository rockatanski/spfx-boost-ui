import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'

import { ColorHexInputSlots, ColorHexInputState } from './ColorHexInput.types'

export const colorHexInputClassNames: SlotClassNames<ColorHexInputSlots> = {
    root: 'fui-ColorHexInput',
}

const useStyles = makeStyles({
    root: {
        '& input': { fontFamily: 'monospace' },
    },
})

/** Apply styling to the ColorHexInput slots based on the state */
export const useColorHexInputStyles = (state: ColorHexInputState): ColorHexInputState => {
    const classes = useStyles()
    state.root.className = mergeClasses(colorHexInputClassNames.root, classes.root, state.root.className)
    return state
}
