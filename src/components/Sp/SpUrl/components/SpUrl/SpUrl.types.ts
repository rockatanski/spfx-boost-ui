import type { ComponentProps, ComponentState, Link, Slot } from '@fluentui/react-components'
import type { SpUrlType } from '@/utilities/Sp/Types/SpFields.types'

export type SpUrlSlots = {
  /** The link */
  root: NonNullable<Slot<typeof Link>>;
}

export type SpUrlProps = ComponentProps<Partial<SpUrlSlots>> & {
  /** Hyperlink. Shows the description, or the URL when there is none. Renders nothing without a URL */
  value: SpUrlType | null | undefined;
}

export type SpUrlState = ComponentState<SpUrlSlots>
