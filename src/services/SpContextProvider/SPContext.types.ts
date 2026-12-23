import { BaseComponentContext } from '@microsoft/sp-component-base';
import { WebPartContext } from '@microsoft/sp-webpart-base'
import { SpUserType } from '@/utilities'
import { FormCustomizerContext, ListViewCommandSetContext } from '@microsoft/sp-listview-extensibility';

/**
 * Context of any SPFx component: web part, extension, form customizer, Copilot UX component
 * (`BaseComponentContext` is the base class of all of them).
 */
export type SpWebContext = WebPartContext | ListViewCommandSetContext | FormCustomizerContext | BaseComponentContext;

export interface SPContextProps {
    context: SpWebContext;
    web?: string;
    /**
     * Should fetch user groups
     * @default false
     */
    getUserGroups?: boolean;
    /**
     * Should fetch user groups
     * @default false
     */
    getJoinedTeamsIds?: boolean;
    fallback?: React.ReactNode;
    showFallback?: boolean;
    children?: React.ReactNode;
}

export type SPContextValue = {
    context?: SpWebContext;
    web?: SPWebData;
    // teamsGroups?: string[];
    loading: boolean;
}

export type SPWebData = Partial<SPWebDataState>

export interface SPWebDataState {
    origin: string;
    url: string;
    userGroups: any[];
    joinedTeamsId: string[];
    timeZone: string;
    timeZoneId: number;
    id: string;
    title: string;
    serverRelativeUrl: string;
    user: SpUserType;
    manager: Partial<SpUserType>;
    userInfo?: {
        userId: string;
        managerId?: string;
        isSiteAdmin: boolean;
    }
}

