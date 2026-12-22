import { SpComponentContextProps } from '@/services'
import { OpenChangeHandler } from '@/utilities'
import { ComponentProps, ComponentState, Popover, PopoverSurface, PopoverTrigger, PopoverTriggerProps, PositioningProps, Slot } from '@fluentui/react-components'

export type GraphPersonaPopoverSlots = {
    popover: NonNullable<Slot<typeof Popover>>;
    popoverTrigger: NonNullable<Slot<typeof PopoverTrigger>>;
    popoverSurface: NonNullable<Slot<typeof PopoverSurface>>;
    persona: NonNullable<Slot<'div'>>;
}

export type GraphPersonaPopoverProps = Omit<ComponentProps<Partial<GraphPersonaPopoverSlots>, 'popover'>, 'children' | 'positioning'> & Pick<SpComponentContextProps, 'context'> & {
    children: PopoverTriggerProps['children'];
    positioning?: PositioningProps;
    /** Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`) */
    userId?: string;
    /** Name shown in the bubble */
    userName?: string;
    /** Popover open state, controlled (like Fluent Popover) */
    open?: boolean;
    /** Popover open state, uncontrolled */
    defaultOpen?: boolean;
    onOpenChange?: OpenChangeHandler;
}

export type GraphPersonaPopoverState = ComponentState<GraphPersonaPopoverSlots> & {
    isHovered: boolean;
}