import * as React from 'react'
import { getIntrinsicElementProps, slot } from '@fluentui/react-utilities'
import { FileIconType, getFileTypeIconAsUrl } from '@fluentui/react-file-type-icons'

import { getFileExtension } from '@/utilities'

import { FileIconProps, FileIconState } from './FileIcon.types'

/**
 * Create the state required to render FileIcon.
 * The images come from the Microsoft CDN, initializeFileTypeIcons() is not needed.
 */
export const useFileIcon = (props: FileIconProps, ref: React.Ref<HTMLImageElement>): FileIconState => {
  const { fileName, iconName, size = 16, ...rest } = props

  const extension: string | FileIconType | undefined = iconName || !fileName ? iconName : getFileExtension(fileName)
  const icon = typeof extension === 'string' ? { extension } : { type: extension as FileIconType }

  return {
    components: { root: 'img' },
    root: slot.always(
      getIntrinsicElementProps('img', {
        ref,
        alt: '',
        src: extension !== undefined && extension !== '' ? getFileTypeIconAsUrl({ ...icon, size, imageFileType: 'png' }) : undefined,
        width: size,
        height: size,
        ...rest,
      }),
      { elementType: 'img' }
    ),
    hasIcon: extension !== undefined && extension !== '',
  }
}
