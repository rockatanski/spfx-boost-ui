import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'

import { CountryPickerSlots, CountryPickerState } from './CountryPicker.types'

export const countryPickerClassNames: SlotClassNames<CountryPickerSlots> = {
    root: 'fui-CountryPicker',
    popover: 'fui-CountryPicker__popover',
}

const useStyles = makeStyles({
    root: {
        fontWeight: tokens.fontWeightRegular,
        minWidth: 0,
    },
    popover: {
        maxHeight: '400px',
        maxWidth: '360px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        // the country list scrolls inside the popover
        '& > *': { minHeight: 0, flexShrink: 1, overflowY: 'auto' },
    },
})

/** Apply styling to the CountryPicker slots based on the state */
export const useCountryPickerStyles = (state: CountryPickerState): CountryPickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(countryPickerClassNames.root, classes.root, state.root.className)
    state.popover.className = mergeClasses(countryPickerClassNames.popover, classes.popover, state.popover.className)
    return state
}
