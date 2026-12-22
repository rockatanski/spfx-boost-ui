import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'

import { FluentIconsPickerSlots, FluentIconsPickerState } from './FluentIconsPicker.types'

export const fluentIconsPickerClassNames: SlotClassNames<FluentIconsPickerSlots> = {
    root: 'fui-FluentIconsPicker',
    input: 'fui-FluentIconsPicker__input',
    list: 'fui-FluentIconsPicker__list',
}

const useStyles = makeStyles({
    root: {
        '& .fui-TagPickerControl__expandIcon': { height: '100%' },
    },
    list: {
        fontSize: '24px',
        maxHeight: '400px',
        overflow: 'hidden',
    },
    tagMedia: {
        fontSize: '16px',
    },
})

/** Classes of the selected tag, used by FluentIconsPicker.tsx */
export const useFluentIconsPickerInnerStyles = useStyles

/** Apply styling to the FluentIconsPicker slots based on the state */
export const useFluentIconsPickerStyles = (state: FluentIconsPickerState): FluentIconsPickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(fluentIconsPickerClassNames.root, classes.root, state.root.className)
    state.input.className = mergeClasses(fluentIconsPickerClassNames.input, state.input.className)
    state.list.className = mergeClasses(fluentIconsPickerClassNames.list, classes.list, state.list.className)
    return state
}
