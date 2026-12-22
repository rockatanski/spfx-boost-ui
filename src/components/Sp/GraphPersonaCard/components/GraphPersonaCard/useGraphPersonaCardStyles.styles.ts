import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { GraphPersonaCardSlots, GraphPersonaCardState } from './GraphPersonaCard.types'

export const graphPersonaCardClassNames: SlotClassNames<GraphPersonaCardSlots> = {
    root: 'fui-GraphPersonaCard',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        width: '320px'
    },
    header: {
        display: 'grid',
        alignItems: 'center',
        gap: '12px',
        padding: '20px 16px 16px',
        paddingBottom: '8px',
        borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    },
    spinner: {
        justifySelf: 'center',
        padding: '20px 16px 16px'
    },
    body: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        overflow: 'auto'
    },
    contactRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground2,
        minHeight: '24px',
    },
    contactIcon: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
        display: 'flex',
        alignItems: 'center',
    },
    contactLink: {
        color: tokens.colorBrandForeground1,
        textDecoration: 'none',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        ':hover': {
            textDecoration: 'underline',
        },
    },
    divider: {
        borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    },
    sectionLabel: {
        fontSize: tokens.fontSizeBase100,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground3,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '6px',
    },
    personaRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '4px 0',
        cursor: 'pointer'
    },
    section: {
        padding: '8px 16px 12px',
    },
    skeleton: {
        backgroundColor: tokens.colorNeutralBackground3,
        borderRadius: tokens.borderRadiusSmall,
        animation: 'pulse 1.5s ease-in-out infinite',
    },
    skeletonLine: {
        height: '12px',
        marginBottom: '8px',
    },
    actions: {
        display: 'flex',
        gap: '10px'
    }
})

/** Styles of the inner elements (header, sections, mini personas; not slots) */
export const useGraphPersonaCardInnerStyles = useStyles

/**
 * Apply styling to the GraphPersonaCard slots based on the state
 */
export const useGraphPersonaCardStyles = (state: GraphPersonaCardState): GraphPersonaCardState => {
    const classes = useStyles()
    state.root.className = mergeClasses(graphPersonaCardClassNames.root, classes.root, state.root.className)
    return state
}
