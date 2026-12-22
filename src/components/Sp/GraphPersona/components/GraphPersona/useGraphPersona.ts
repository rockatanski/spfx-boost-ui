import React from 'react'

import { 
  Persona,
  slot,
  Avatar,
  PersonaProps,
  Popover,
  PopoverTrigger,
  PopoverSurface,
  PopoverSurfaceProps
} from '@fluentui/react-components'

import { GraphPersonaProps, GraphPersonaState } from './GraphPersona.types'

import { useGraphUserImage } from '../../utils/useGraphUserImage'

import { GraphPersonaCard } from '../../../GraphPersonaCard'

export const useGraphPersona = (props: GraphPersonaProps, ref: React.Ref<HTMLDivElement>): GraphPersonaState => {

  const { context, userId, avatar, popover, graphPersonaCard, ...restProps } = props

  const imageUrl = useGraphUserImage({ userId, context })

  const avatarSlot = slot.always(avatar, {
    elementType: Avatar,
    defaultProps: {
      image: {
        src: imageUrl
      }
    }
  })

  const rootSlot = slot.always({ref, ...restProps} as PersonaProps, {
    elementType: Persona,
    defaultProps: {
      avatar: avatarSlot,
    }
  })

  const popoverSlot = graphPersonaCard === null ? 
    null
    :
    slot.always(popover, {
      elementType: Popover,
      defaultProps: {
        positioning: 'below-start',
        openOnHover: true,
        mouseLeaveDelay: 0,
      }
    }) 
      
  const popoverTriggerSlot = graphPersonaCard === null ? 
    null
    :
    slot.always({}, {
      elementType: PopoverTrigger,
      defaultProps: {
        disableButtonEnhancement: true
      }
    })

  const popoverSurfaceSlot = graphPersonaCard === null ? 
    null
    :
    slot.always({} as PopoverSurfaceProps, {
      elementType: PopoverSurface,
      defaultProps: {}
    })

  const graphPersonaCardSlot = graphPersonaCard === null ? 
    null
    :
    slot.always(graphPersonaCard, {
      elementType: GraphPersonaCard,
      defaultProps: {
        userId: userId,
        context
      }
    })

  
  return {
    root: rootSlot,
    popover: popoverSlot,
    popoverTrigger: popoverTriggerSlot,
    popoverSurface: popoverSurfaceSlot,
    graphPersonaCard: graphPersonaCardSlot,
    components: { 
      root: Persona, 
      popover: Popover,
      popoverTrigger: PopoverTrigger,
      popoverSurface: PopoverSurface,
      graphPersonaCard: GraphPersonaCard
    }
  }
}