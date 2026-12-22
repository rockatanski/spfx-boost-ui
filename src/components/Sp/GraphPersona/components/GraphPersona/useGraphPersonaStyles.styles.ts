import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'

import type { SlotClassNames } from '@fluentui/react-components'
import { GraphPersonaSlots, GraphPersonaState, InternalGraphPersonaSlots } from './GraphPersona.types'

export const graphPersonaClassNames: SlotClassNames<GraphPersonaSlots & InternalGraphPersonaSlots> = {
    root: 'fui-GraphPersona',
    popover: 'fui-GraphPersona__popover',
    graphPersonaCard: 'fui-GraphPersona__graphPersonaCard',
    popoverTrigger: 'fui-GraphPersona__popoverTrigger',
    popoverSurface: 'fui-GraphPersona__popoverSurface',
}

const useStyles = makeStyles({
    root: {
        cursor: 'pointer'
    },
    popoverSurface: {
        padding: '0px',
        borderRadius: tokens.borderRadiusXLarge
    },
    graphPersonaCard: {
        // whole card on normal screens, scrolls only on small ones
        maxHeight: 'min(560px, calc(100dvh - 48px))'
    }
})

export const useGraphPersonaStyles = (state: GraphPersonaState): GraphPersonaState => {

    const classes = useStyles()

    state.root.className = mergeClasses(
        graphPersonaClassNames.root,
        classes.root,
        state.root.className
    )

    if (state.popoverSurface && state.graphPersonaCard) {
        state.popoverSurface.className = mergeClasses(
            graphPersonaClassNames.popoverSurface,
            classes.popoverSurface,
            state.popoverSurface.className
        )
     
        state.graphPersonaCard.className = mergeClasses(
            graphPersonaClassNames.graphPersonaCard,
            classes.graphPersonaCard,
            state.graphPersonaCard.className
        )
    }

    return state
}