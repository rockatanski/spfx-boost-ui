import { useMemo } from 'react'

import { useSPContext } from './SPContext'
import { SPContextValue, SpWebContext } from './SPContext.types'
import { getUserFromContext } from './utils/getUserFromContext'

/**
 * SharePoint props every Sp component accepts. Both are optional: without them the component
 * uses the SpContextProvider around it.
 */
export type SpComponentContextProps = {
    /**
     * SPFx context (this.context of the web part or extension).
     * @default context of the SpContextProvider
     */
    context?: SpWebContext;
    /**
     * Absolute url of the web the component reads from.
     * @default web of the SpContextProvider, else the current web of `context`
     */
    web?: string;
}

/**
 * Context of a Sp component: its own `context` / `web` props win, the SpContextProvider fills the rest.
 * Works without a provider when `context` is passed.
 */
export const useSpComponentContext = (props: SpComponentContextProps): SPContextValue => {
    const provider = useSPContext()
    const { context: contextProp, web: webProp } = props

    return useMemo(() => {
        if (!contextProp && !webProp) return provider ?? { loading: false }

        const context = contextProp ?? provider?.context
        const sameWeb = !webProp || webProp === provider?.web?.url
        const providerWeb = provider?.web && (!contextProp || contextProp === provider.context) && sameWeb ? provider.web : undefined

        return {
            loading: false,
            context,
            web: providerWeb ?? {
                url: webProp ?? context?.pageContext?.web?.absoluteUrl,
                title: sameWeb ? context?.pageContext?.web?.title : undefined,
                user: context?.pageContext ? getUserFromContext(context) : provider?.web?.user,
                timeZone: provider?.web?.timeZone,
                timeZoneId: provider?.web?.timeZoneId,
            },
        }
    }, [provider, contextProp, webProp])
}
