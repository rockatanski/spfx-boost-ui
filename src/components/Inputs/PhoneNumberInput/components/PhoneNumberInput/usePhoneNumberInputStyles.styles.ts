import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'

import { PhoneNumberInputSlots, PhoneNumberInputState } from './PhoneNumberInput.types'

export const phoneNumberInputClassNames: SlotClassNames<PhoneNumberInputSlots> = {
    root: 'fui-PhoneNumberInput',
    countryPicker: 'fui-PhoneNumberInput__countryPicker',
    input: 'fui-PhoneNumberInput__input',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
    },
})

/** Apply styling to the PhoneNumberInput slots based on the state */
export const usePhoneNumberInputStyles = (state: PhoneNumberInputState): PhoneNumberInputState => {
    const classes = useStyles()
    state.root.className = mergeClasses(phoneNumberInputClassNames.root, classes.root, state.root.className)
    state.countryPicker.className = mergeClasses(phoneNumberInputClassNames.countryPicker, state.countryPicker.className)
    state.input.className = mergeClasses(phoneNumberInputClassNames.input, state.input.className)
    return state
}
