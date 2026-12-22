import { TRANSPARENT_PATTERN_URL } from '../../../../../styles/transparentPattern';
import { makeStyles, mergeClasses, SlotClassNames, tokens } from "@fluentui/react-components";

import { SmartColorPickerSlots, SmartColorPickerState } from './SmartColorPicker.types';

export const smartColorPickerClassNames: SlotClassNames<SmartColorPickerSlots> = {
    root: 'fui-SmartColorPicker',
};

const useStyles = makeStyles({
    root: {
        position: 'relative',
        width: '100%'
    },
    header: {
        padding: tokens.spacingVerticalS,
        display: 'flex',
        justifyContent: 'space-between'
    },
    content: {
        display: 'grid',
        gap: tokens.spacingVerticalS,
        padding: tokens.spacingVerticalS,
        borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
        borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    },
    footer: {
        padding: tokens.spacingVerticalS,
    },
    copyPaste: {
        display: 'flex',
        gap: tokens.spacingVerticalSNudge,
    },
    copyPasteButton: {
        minWidth: 'fit-content',
        padding: 0,
    },
    colorPicker: {
        display: 'grid',
        gridTemplateColumns: 'auto min-content min-content',
        gap: tokens.spacingHorizontalSNudge,
    },
    colorArea: {
        pointerEvents: 'auto',
        minWidth: '160px',
        minHeight: '160px',
        maxHeight: '160px',
        margin: 0,
    },
    colorAreaThumb: {
        cursor: 'pointer',
        pointerEvents: 'auto',
    },
    slider: {
        minHeight: '160px',
        maxHeight: '160px',
    },
    previewRow: {
        display: 'grid',
        gridTemplateColumns: '1fr min-content',
        justifyContent: 'space-between',
        gap: tokens.spacingVerticalS,
        alignItems: 'center',
    },
    previewValue: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
        // only as wide as its content, so the remove button sits right next to the input
        '& > :first-child': { width: 'auto', minWidth: 0 },
    },
    eyeDropper: {
        padding: 0,
    },
    anglePicker: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'start',
    },
    disabled: {
        opacity: 0.6,
        pointerEvents: 'none',
    },
    swatchPicker: {
        width: 'fit-content',
        paddingTop: tokens.spacingVerticalXS
    },
    colorPickerThumbsHidden: {
        '& .fui-ColorArea__thumb': {
            display: 'none'
        },
        '& .fui-ColorSlider__thumb': {
            display: 'none'
        }
    },
    themeColorPicker: {
        // as wide as the color area above: the swatches fill the whole row
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(26px, 1fr))',
        justifyItems: 'center',
        maxHeight: '130px',
        '::-webkit-scrollbar': {
            width: '5px',
            height: '5px'
        },
        /* Track */
        '::-webkit-scrollbar-track': {
            backgroundColor: 'transparent'
        },
        /* Handle */
        '::-webkit-scrollbar-thumb': {
            border: '1px solid ' + tokens.colorNeutralStrokeAccessible,
            backgroundColor: tokens.colorNeutralStrokeAccessible,
            borderRadius: '5px'
        },
        /* Handle on hover */
        '::-webkit-scrollbar-thumb:hover': {
            backgroundColor: tokens.colorNeutralStrokeAccessibleHover
        }
    },
    alphaSliderRail_fix: {
        backgroundImage: `linear-gradient(var(--fui-AlphaSlider--direction), transparent, ${tokens.colorNeutralBackground1})`,
        '::before': {
            zIndex: -1,
            backgroundImage: `url("${TRANSPARENT_PATTERN_URL}")`,
        }
    }
})

/** Classes of the inner parts, used by SmartColorPicker.tsx */
export const useSmartColorPickerInnerStyles = useStyles

/** Apply styling to the SmartColorPicker slots based on the state */
export const useSmartColorPickerStyles = (state: SmartColorPickerState): SmartColorPickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(smartColorPickerClassNames.root, classes.root, state.disabled && classes.disabled, state.root.className)
    return state
}
