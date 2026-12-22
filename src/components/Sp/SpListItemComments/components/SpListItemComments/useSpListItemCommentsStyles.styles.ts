import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpListItemCommentsSlots, SpListItemCommentsState } from './SpListItemComments.types'

export const spListItemCommentsClassNames: SlotClassNames<SpListItemCommentsSlots> = {
    root: 'fui-SpListItemComments',
    scrollArea: 'fui-SpListItemComments__scrollArea',
}

const useStyles = makeStyles({
    root: {
        display: 'grid',
        width: '100%',
        gridTemplateRows: 'min-content auto min-content',
        backgroundColor: tokens.colorNeutralBackground1,
        height: 'inherit',
        '& div[data-overlayscrollbars-viewport]': {
            backgroundColor: 'inherit'
        }
    },
    scrollArea: {
        backgroundColor: 'inherit'
    },
    commentsContainer: {
        display: 'flex', 
        flexDirection: 'column', 
        gap: tokens.spacingVerticalS, 
        backgroundColor: 'inherit',
        padding: tokens.spacingVerticalMNudge
    },
    dividerText: {
        color: tokens.colorNeutralForeground3
    },
    dateDivider: {
        display: 'flex', 
        justifyContent: 'center', 
        position: 'sticky', 
        top: 0, 
        zIndex: 2,
        backgroundColor: 'inherit',
           '::after': {
                content: '""',
                display: 'block',
                position: 'absolute',
                zIndex: '-1',
                backgroundColor: 'inherit',
                left: '-10px',
                right: '-10px',
                top: 0,
                bottom: 0
            }
        }
})

/** Styles of the comment list and date dividers (not slots) */
export const useSpListItemCommentsInnerStyles = useStyles

/**
 * Apply styling to the SpListItemComments slots based on the state
 */
export const useSpListItemCommentsStyles = (state: SpListItemCommentsState): SpListItemCommentsState => {
    const classes = useStyles()
    state.root.className = mergeClasses(spListItemCommentsClassNames.root, classes.root, state.root.className)
    state.scrollArea.className = mergeClasses(spListItemCommentsClassNames.scrollArea, classes.scrollArea, state.scrollArea.className)
    return state
}
