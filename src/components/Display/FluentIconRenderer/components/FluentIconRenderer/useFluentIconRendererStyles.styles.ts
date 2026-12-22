import { mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { FluentIconRendererSlots, FluentIconRendererState } from './FluentIconRenderer.types'

export const fluentIconRendererClassNames: SlotClassNames<FluentIconRendererSlots> = {
  root: 'fui-FluentIconRenderer',
}

/**
 * Apply styling to the FluentIconRenderer slots based on the state
 */
export const useFluentIconRendererStyles = (state: FluentIconRendererState): FluentIconRendererState => {
  state.root.className = mergeClasses(fluentIconRendererClassNames.root, state.root.className)
  return state
}
