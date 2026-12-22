/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { SpUrlProps, SpUrlSlots } from './SpUrl.types'
import { useSpUrl } from './useSpUrl'
import { useSpUrlStyles } from './useSpUrlStyles.styles'

/**
 * Value of a SharePoint Hyperlink column as a link (read only), opens in a new tab.
 */
export const SpUrl: ForwardRefComponent<SpUrlProps> = React.forwardRef((props, ref) => {
  const state = useSpUrl(props, ref as React.Ref<HTMLAnchorElement>)
  useSpUrlStyles(state)
  assertSlots<SpUrlSlots>(state)

  if (!props.value?.Url) return null

  return <state.root />
})

SpUrl.displayName = 'SpUrl'
