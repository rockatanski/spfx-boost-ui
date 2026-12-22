import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { LoopScrollInternalSlots, LoopScrollSlots, LoopScrollState } from './LoopScroll.types'

export const loopScrollClassNames: SlotClassNames<LoopScrollSlots & LoopScrollInternalSlots> = {
    root: 'fui-LoopScroll',
    content: 'fui-LoopScroll__content',
}

const useStyles = makeStyles({
    root: {
        position: 'relative',
        overflowY: 'scroll',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none'
        }
    }
})

/**
 * Apply styling to the LoopScroll slots based on the state
 */
export const useLoopScrollStyles = (state: LoopScrollState): LoopScrollState => {
    const classes = useStyles()
    state.root.className = mergeClasses(loopScrollClassNames.root, classes.root, state.root.className)
    state.content.className = mergeClasses(loopScrollClassNames.content, state.content.className)
    return state
}
