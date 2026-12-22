import * as React from 'react'
import { slot } from '@fluentui/react-utilities'

import { getFluentIcon, useFluentIcons } from '../../utils/loadFluentIcons'
import { FluentIconRendererProps, FluentIconRendererState } from './FluentIconRenderer.types'

/**
 * Create the state required to render FluentIconRenderer.
 */
export const useFluentIconRenderer = (props: FluentIconRendererProps, ref: React.Ref<SVGSVGElement>): FluentIconRendererState => {
  const { iconName, ...rest } = props

  const icons = useFluentIcons(!!iconName)
  const Icon = iconName && icons ? getFluentIcon(icons, iconName) : null

  return {
    // the icon component renders the svg
    components: { root: (Icon ?? 'svg') as unknown as 'svg' },
    root: slot.always({ ref, ...rest } as FluentIconRendererState['root'], { elementType: (Icon ?? 'svg') as unknown as 'svg' }),
    hasIcon: !!Icon,
  }
}
