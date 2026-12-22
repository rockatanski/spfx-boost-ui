import { makeStyles, mergeClasses, shorthands, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpFilePickerSlots, SpFilePickerState } from './SpFilePicker.types'

export const spFilePickerClassNames: SlotClassNames<SpFilePickerSlots> = {
    root: 'fui-SpFilePicker',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
        maxWidth: '100%',
    },
})

const useInnerStyles = makeStyles({
    tag: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
        maxWidth: '100%',
        boxSizing: 'border-box',
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalXS} ${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        backgroundColor: tokens.colorNeutralBackground1,
        cursor: 'pointer',
        ...shorthands.border(tokens.strokeWidthThin, 'solid', tokens.colorNeutralStroke1),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        ':hover': {
            backgroundColor: tokens.colorNeutralBackground1Hover,
            ...shorthands.borderColor(tokens.colorNeutralStroke1Hover),
        },
    },
    tagDisabled: {
        cursor: 'default',
        ':hover': {
            backgroundColor: tokens.colorNeutralBackground1,
            ...shorthands.borderColor(tokens.colorNeutralStroke1),
        },
    },
    text: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
    },
    name: {
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    location: {
        fontSize: tokens.fontSizeBase200,
        lineHeight: tokens.lineHeightBase200,
        color: tokens.colorNeutralForeground3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    locationLink: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
    },
    separator: {
        padding: `0 ${tokens.spacingHorizontalXXS}`,
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
    },
    icon: {
        paddingRight: '0 !important',
    },
})

/** Styles of the file tag and buttons (not slots) */
export const useSpFilePickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpFilePicker slots based on the state
 */
export const useSpFilePickerStyles = (state: SpFilePickerState): SpFilePickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(spFilePickerClassNames.root, classes.root, state.root.className)
    return state
}
