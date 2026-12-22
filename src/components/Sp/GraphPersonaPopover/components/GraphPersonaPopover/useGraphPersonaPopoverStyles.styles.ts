import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'
import { GraphPersonaPopoverSlots, GraphPersonaPopoverState } from './GraphPersonaPopover.types'

export const graphPersonaPopoverClassNames: SlotClassNames<GraphPersonaPopoverSlots> = {
    popover: 'fui-GraphPersonaPopover',
    popoverTrigger: 'fui-GraphPersonaPopover__popoverTrigger',
    popoverSurface: 'fui-GraphPersonaPopover__popoverSurface',
    persona: 'fui-GraphPersonaPopover__persona',
}

const useStyles = makeStyles({
    popoverSurface: {
        padding: '2px',
        borderRadius: tokens.borderRadiusCircular,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
        animationDuration: '0s',
        // marginTop: '2px',
        '> div:first-of-type' : {
            bottom: '-2px'
        },
        '::after': {
            content: '""',
            position: 'absolute',
            top: '-0px',
            left: '-0px',
            right: '-0px',
            bottom: '-5px',
            background: tokens.colorTransparentBackground
            // background: 'red'
        }
    },
    notHovered: {
        '& .fui-Avatar' : {
            margin: 0
        },
        // only the avatar: no empty text area next to it
        '& .fui-Persona__primaryText, & .fui-Persona__secondaryText': {
            display: 'none'
        },
        '& .fui-Persona': {
            columnGap: 0
        }
    },
    persona: {
        backgroundColor: 'transparent',
        alignItems: 'center',
        columnGap: tokens.spacingHorizontalSNudge,
        borderRadius: tokens.borderRadiusCircular,
        // no browser focus ring around the pill on mouse hover
        ':focus': { outlineStyle: 'none' },
        ':focus-visible': { outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus1}` },
    },
    isHovered: {
        '& .fui-Persona__primaryText': {
            fontSize: tokens.fontSizeBase200,
            lineHeight: tokens.lineHeightBase200,
            fontWeight: tokens.fontWeightSemibold,
            color: tokens.colorNeutralForeground1,
            paddingRight: tokens.spacingHorizontalS
        }
    }
})

export const useGraphPersonaPopoverStyles = (state: GraphPersonaPopoverState): GraphPersonaPopoverState => {
    const classes = useStyles()

    state.popoverSurface.className = mergeClasses(
        graphPersonaPopoverClassNames.popoverSurface,
        classes.popoverSurface,
        state.isHovered ?  classes.isHovered : classes.notHovered,
        state.popoverSurface.className
    )
    state.persona.className = mergeClasses(graphPersonaPopoverClassNames.persona, classes.persona, state.persona.className)

    return state
}