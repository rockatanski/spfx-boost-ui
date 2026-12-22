import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'

import { ThemeColorPickerSlots, ThemeColorPickerState } from './ThemeColorPicker.types'

export const themeColorPickerClassNames: SlotClassNames<ThemeColorPickerSlots> = {
    root: 'fui-ThemeColorPicker',
}

/** Class of a swatch button */
export const themeColorPickerSwatchClassName = 'fui-ThemeColorPicker__swatch'

const useStyles = makeStyles({
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 0,
        overflow: 'auto'
    },
    button: {
        position: 'relative',
        width: '20px', 
        height: '20px', 
        border: '1px solid transparent',
        cursor: 'pointer',
        margin: '3px',
        borderRadius: tokens.borderRadiusCircular,
        ':hover::before': {
            content: "''",
            cursor: 'pointer',
            pointerEvents: 'none',
            position: 'absolute',
            inset: '-4px',
            borderRadius: tokens.borderRadiusCircular,
            boxSizing: 'border-box',
            transition : 'border 0.1s ease-in-out',
            border: `${tokens.strokeWidthThick} solid ${tokens.colorBrandStroke2Hover}`
        },
        '&[data-selected="true"]::before': {
            content: "''",
            cursor: 'pointer',
            pointerEvents: 'none',
            position: 'absolute',
            inset: '-4px',
            borderRadius: tokens.borderRadiusCircular,
            boxSizing: 'border-box',
            border: `${tokens.strokeWidthThick} solid ${tokens.colorBrandStroke1}`
        }
    }
})

/** Classes of the swatch buttons, used by ThemeColorPicker.tsx */
export const useThemeColorPickerSwatchStyles = useStyles

/** Apply styling to the ThemeColorPicker slots based on the state */
export const useThemeColorPickerStyles = (state: ThemeColorPickerState): ThemeColorPickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(themeColorPickerClassNames.root, classes.root, state.root.className)
    return state
}
