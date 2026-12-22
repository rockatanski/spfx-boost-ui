import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'

import { ColorPreviewSlots, ColorPreviewState } from './ColorPreview.types'

export const colorPreviewClassNames: SlotClassNames<ColorPreviewSlots> = {
    root: 'fui-ColorPreview',
    swatch: 'fui-ColorPreview__swatch',
    label: 'fui-ColorPreview__label',
    hexInput: 'fui-ColorPreview__hexInput',
}

const useStyles = makeStyles({
    root: {
        display: 'grid',
        alignItems: 'center',
        gridTemplateColumns: 'min-content 1fr',
        gap: tokens.spacingVerticalS,
        width: '100%',
    },
    swatch: {
        position: 'relative',
        height: '40px',
        width: '40px',
        flexShrink: 0,
        overflow: 'hidden',
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: '#fff',
    },
    noColor: {
        color: tokens.colorNeutralForeground4,
        backgroundColor: tokens.colorNeutralBackground3,
        backgroundImage: `linear-gradient(to top right, transparent calc(50% - 0.5px), currentColor calc(50% - 0.5px), currentColor calc(50% + 0.5px), transparent calc(50% + 0.5px)),
            linear-gradient(to top left, transparent calc(50% - 0.5px), currentColor calc(50% - 0.5px), currentColor calc(50% + 0.5px), transparent calc(50% + 0.5px))`,
    },
    label: {
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        lineHeight: '42px',
    },
    hexInput: {
        maxWidth: '100px',
    },
})

/** Apply styling to the ColorPreview slots based on the state */
export const useColorPreviewStyles = (state: ColorPreviewState): ColorPreviewState => {
    const classes = useStyles()
    state.root.className = mergeClasses(colorPreviewClassNames.root, classes.root, state.root.className)
    state.swatch.className = mergeClasses(colorPreviewClassNames.swatch, classes.swatch, !state.hasColor && classes.noColor, state.swatch.className)
    if (state.label) state.label.className = mergeClasses(colorPreviewClassNames.label, classes.label, state.label.className)
    if (state.hexInput) state.hexInput.className = mergeClasses(colorPreviewClassNames.hexInput, classes.hexInput, state.hexInput.className)
    return state
}
