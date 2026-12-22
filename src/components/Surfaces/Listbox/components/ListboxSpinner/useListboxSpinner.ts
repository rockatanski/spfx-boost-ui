import * as React from 'react'
import { Spinner } from '@fluentui/react-components'
import { slot } from '@fluentui/react-utilities'

import { ListboxSpinnerProps, ListboxSpinnerState } from './ListboxSpinner.types'

/**
 * Create the state required to render ListboxSpinner.
 */
export const useListboxSpinner = (props: ListboxSpinnerProps, ref: React.Ref<HTMLDivElement>): ListboxSpinnerState => ({
  components: { root: Spinner },
  root: slot.always({ ref, size: 'tiny', ...props } as ListboxSpinnerState['root'], { elementType: Spinner }),
})
