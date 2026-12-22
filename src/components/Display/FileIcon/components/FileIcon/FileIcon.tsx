/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { FileIconProps, FileIconSlots } from './FileIcon.types'
import { useFileIcon } from './useFileIcon'
import { useFileIconStyles } from './useFileIconStyles.styles'

/**
 * Office file type icon for a file name or extension.
 */
export const FileIcon: ForwardRefComponent<FileIconProps> = React.forwardRef((props, ref) => {
  const state = useFileIcon(props, ref as React.Ref<HTMLImageElement>)
  useFileIconStyles(state)
  assertSlots<FileIconSlots>(state)

  return state.hasIcon ? <state.root /> : null
})

FileIcon.displayName = 'FileIcon'
