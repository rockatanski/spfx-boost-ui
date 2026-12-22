import type { ComponentState, Slot } from '@fluentui/react-components'
import type { FluentIconsProps } from '@fluentui/react-icons'

export type FluentIconRendererSlots = {
  /** The icon (svg) */
  root: NonNullable<Slot<'svg'>>;
}

export type FluentIconRendererProps = FluentIconsProps & {
  /** Icon name, e.g. "CalendarRegular" (sized names like "Calendar24Regular" also work) */
  iconName: string;
}

export type FluentIconRendererState = ComponentState<FluentIconRendererSlots> & {
  /** False while the icons are loading or when the name is unknown */
  hasIcon: boolean;
}
