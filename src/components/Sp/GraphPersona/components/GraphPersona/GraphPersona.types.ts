import { ComponentProps, ComponentState, Persona, Popover, PopoverSurface, PopoverTrigger, Slot } from '@fluentui/react-components'
import { SpComponentContextProps } from '@/services';
import { GraphPersonaCard } from '../../../GraphPersonaCard';

export type GraphPersonaSlots = {
    root: NonNullable<Slot<typeof Persona>>;
    popover?: NonNullable<Slot<typeof Popover>>;
    graphPersonaCard?: NonNullable<Slot<typeof GraphPersonaCard>>;
}

export type GraphPersonaProps = ComponentProps<GraphPersonaSlots> & Pick<SpComponentContextProps, 'context'> & {
    /** Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`). Shows the profile card on hover */
    userId?: string;
}

export type InternalGraphPersonaSlots = {
    popoverTrigger?: NonNullable<Slot<typeof PopoverTrigger>>;
    popoverSurface?: NonNullable<Slot<typeof PopoverSurface>>;
}

export type GraphPersonaState = ComponentState<GraphPersonaSlots & InternalGraphPersonaSlots>