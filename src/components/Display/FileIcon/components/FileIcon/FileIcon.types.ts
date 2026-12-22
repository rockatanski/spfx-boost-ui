import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import type { FileTypeIconSize, FileIconType } from '@fluentui/react-file-type-icons'

export type FileIconSlots = {
  root: NonNullable<Slot<'img'>>;
}

export type FileIconProps = ComponentProps<FileIconSlots> & {
  /** File name or url, the icon is taken from its extension */
  fileName?: string;
  /** Extension ('docx') or FileIconType. Takes precedence over fileName */
  iconName?: string | FileIconType;
  /**
   * Icon size in px
   * @default 16
   */
  size?: FileTypeIconSize;
}

export type FileIconState = ComponentState<FileIconSlots> & {
  /** Nothing is rendered when there is no extension or icon name */
  hasIcon: boolean;
}
