import { SmartColorPickerValue } from "../components/SmartColorPicker/SmartColorPicker.types";

export const DefaultSmartColorPickerValue: SmartColorPickerValue = {
    solid: {
        color: { h: 222, s: 0.62, v: 0.77, a: 1 },
        token: ''
    },
    gradient: {
        angle: 0,
        colors: [
            {
                color: { h: 270, s: 0.26, v: 0.91, a: 1 },
                token: '',
                stop: 0
            },
            {
                color: { h: 210, s: 0.25, v: 0.99, a: 1 },
                token: '',
                stop: 100
            }
        ],
        activeIndex: 0
    },
    type: 'solid'
}