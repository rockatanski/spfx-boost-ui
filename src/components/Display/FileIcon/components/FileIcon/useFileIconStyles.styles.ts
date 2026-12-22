import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { FileIconSlots, FileIconState } from './FileIcon.types'

export const fileIconClassNames: SlotClassNames<FileIconSlots> = {
  root: 'fui-FileIcon',
}

const useStyles = makeStyles({
  root: {
    paddingRight: '6px',
    flexShrink: 0,
  },
})

/**
 * Apply styling to the FileIcon slots based on the state
 */
export const useFileIconStyles = (state: FileIconState): FileIconState => {
  const classes = useStyles()
  state.root.className = mergeClasses(fileIconClassNames.root, classes.root, state.root.className)
  return state
}
