import { SpComponentContextProps } from '@/services'
import { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'

export type GraphPersonaCardSlots = {
    root: NonNullable<Slot<'div'>>
}

export type GraphPersonaCardProps = ComponentProps<GraphPersonaCardSlots> & SpComponentContextProps & {
    /** Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`) */
    userId: string
    /** Show manager section. @default true */
    showManager?: boolean
    /** Show direct reports section. @default true */
    showDirectReports?: boolean
}

export type GraphUserPresence = {
    availability?: string
    activity?: string
}

export type GraphUserProfile = {
    displayName?: string
    jobTitle?: string
    department?: string
    mail?: string
    businessPhones?: string[]
    mobilePhone?: string
    officeLocation?: string
    id?: string
}

export type GraphPersonaCardState = ComponentState<GraphPersonaCardSlots> & {
    userId: string;
    currentUserId: string;
    profile: GraphUserProfile | undefined;
    manager: GraphUserProfile | undefined;
    directReports: GraphUserProfile[];
    imageUrl: string | undefined;
    presence: GraphUserPresence | undefined;
    /** SPFx context of the card, used for the photos of the manager and the direct reports */
    context: SpComponentContextProps['context'];
    showManager: boolean;
    showDirectReports: boolean;
    loading: boolean;
    openPreviewUser?: (userId?: string) => void;
}
