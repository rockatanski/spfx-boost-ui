import * as React from 'react'
import { Link } from '@fluentui/react-components'
import { slot } from '@fluentui/react-utilities'

import { SpUrlProps, SpUrlState } from './SpUrl.types'

/**
 * Create the state required to render SpUrl.
 */
export const useSpUrl = (props: SpUrlProps, ref: React.Ref<HTMLAnchorElement>): SpUrlState => {
  const { value, ...rest } = props

  return {
    components: { root: Link },
    root: slot.always(
      { ref, href: value?.Url, target: '_blank', rel: 'noopener noreferrer', children: value?.Description || value?.Url, ...rest } as SpUrlState['root'],
      { elementType: Link }
    ),
  }
}
