import * as React from 'react'

import { debounce } from '@microsoft/sp-lodash-subset'
import { Popover, PopoverSurface, PopoverTrigger, slot } from '@fluentui/react-components'

import { GraphPersonaPopoverProps, GraphPersonaPopoverState } from './GraphPersonaPopover.types'
import { GraphPersona, GraphPersonaProps } from '../../../GraphPersona'

/**
 * Create the state required to render GraphPersonaPopover.
 */
export const useGraphPersonaPopover = (props: GraphPersonaPopoverProps): GraphPersonaPopoverState => {
    const { 
        context,
        userId,
        userName,
        positioning,
        children,
        onOpenChange,
        popoverTrigger: _popoverTrigger,
        popoverSurface: _popoverSurface,
        persona: _persona,
        ...restProps
    } = props

    const [isHovered, setIsHovered] = React.useState(false)

    const popoverSlot = slot.always(undefined, {
        elementType: Popover,
        defaultProps: {
            ...restProps,
            onOpenChange: onOpenChange ? (ev, data) => onOpenChange(ev, { open: data.open }) : undefined,
            openOnHover: true,
            withArrow: true,
            mouseLeaveDelay: 0,
            size: 'small',
            positioning: {
                offset: {
                    crossAxis: 0,
                    mainAxis: -2,
                },
                position: 'above',
                align: 'center',
                ...positioning
            }
        }
    })

    const popoverTriggerSlot = slot.always(props.popoverTrigger, {
        elementType: PopoverTrigger,
        defaultProps: {
            children
        }
    })

    const onMouseLeaveHandler = React.useMemo(() => debounce(() => setIsHovered(false), 20), [])

    const popoverSurfaceSlot = slot.always(props.popoverSurface, {
        elementType: PopoverSurface,
        defaultProps: {
            
            onMouseEnter: () => {
                onMouseLeaveHandler.cancel()
                setIsHovered(true)
            },
            onMouseLeave: onMouseLeaveHandler
        }
    })

    const personaSlot = slot.always(props.persona, {
        elementType: GraphPersona,
        defaultProps: {
            size: 'extra-small',
            userId: userId,
            context,
            personCardInteraction: 'none',
            style: {
                display: 'flex',
                margin: 0
            },
            avatar: {
                name: userName,
                color: 'colorful'
            },
            primaryText: isHovered ? userName : undefined,
            name: isHovered ? userName : undefined
        } as GraphPersonaProps
    })

    return {
        popover: popoverSlot,
        popoverTrigger: popoverTriggerSlot,
        popoverSurface: popoverSurfaceSlot,
        persona: personaSlot,
        isHovered: isHovered,
        components: { popover: Popover, popoverTrigger: PopoverTrigger, popoverSurface: PopoverSurface, persona: GraphPersona }
    }
}

