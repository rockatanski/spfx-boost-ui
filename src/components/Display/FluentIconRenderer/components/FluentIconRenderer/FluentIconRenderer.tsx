/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { FluentIconRendererProps, FluentIconRendererSlots } from './FluentIconRenderer.types'
import { useFluentIconRenderer } from './useFluentIconRenderer'
import { useFluentIconRendererStyles } from './useFluentIconRendererStyles.styles'

/**
 * Renders any Fluent UI icon by name. The icons are loaded on demand in their own chunk.
 */
export const FluentIconRenderer: ForwardRefComponent<FluentIconRendererProps> = React.forwardRef((props, ref) => {
  const state = useFluentIconRenderer(props, ref as React.Ref<SVGSVGElement>)
  useFluentIconRendererStyles(state)
  assertSlots<FluentIconRendererSlots>(state)

  return state.hasIcon ? <state.root /> : null
})

FluentIconRenderer.displayName = 'FluentIconRenderer'
