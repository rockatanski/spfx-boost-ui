import type { Button, ComponentProps, ComponentState, Slot } from '@fluentui/react-components'

export type EyeDropperSlots = {
    root: NonNullable<Slot<typeof Button>>;
}

export type EyeDropperOnChangeData = {
    /** Picked color as #rrggbb */
    value: string;
}

export type EyeDropperProps = Omit<ComponentProps<Partial<EyeDropperSlots>>, 'onChange'> & {
    /** Called with the color picked from the screen */
    onChange?: (ev: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, data: EyeDropperOnChangeData) => void;
    appearance?: 'secondary' | 'primary' | 'outline' | 'subtle' | 'transparent';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
}

export type EyeDropperState = ComponentState<EyeDropperSlots> & {
    /** The browser supports the EyeDropper API (Chrome, Edge). The component renders nothing otherwise. */
    supported: boolean;
}
