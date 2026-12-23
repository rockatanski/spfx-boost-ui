import React from 'react'

import { FluentProvider, IdPrefixProvider, webLightTheme, webDarkTheme } from '@fluentui/react-components'
import { PortalCompatProvider } from '@fluentui/react-portal-compat'

import { createLinkClickHandler, OpenLinkContext } from './openLink'
import { SpFluentProviderProps } from './SpFluentProvider.types'
import { useFitPopups } from './useFitPopups'
import { isDarkFluentTheme } from './useIsDarkTheme'

export const SpFluentProvider: React.FC<SpFluentProviderProps> = (props) => {
    const {id, isDarkTheme, theme, style, className, openLink, fitPopups = false} = props

    const rootRef = React.useRef<HTMLDivElement>(null)
    useFitPopups(rootRef, fitPopups)

    const onLinkClick = React.useMemo(() => openLink && createLinkClickHandler(openLink), [openLink])
    // a provider inside of another one keeps the function of the outer one
    const outerOpenLink = React.useContext(OpenLinkContext)
  
    const fluentTheme = theme ?? (isDarkTheme ? webDarkTheme : webLightTheme)
    // native links, scrollbars and form controls follow the dark theme
    const colorScheme = isDarkFluentTheme(fluentTheme) ? 'dark' : undefined

    const idPrefix: string = id ? 'id-' + id + '-' : 'id-'

    // SPFx Tabster polyfill: SharePoint's host FluentProvider creates an older
    // Tabster instance on window that is missing `attrHandlers`. Fluent UI v9
    // components using Popover call getModalizer/getRestorer which crash on
    // `tabsterCore.attrHandlers.set(...)`. Adding an empty Map lets the newer
    // Tabster code register its handlers without touching the rest of the
    // SharePoint Tabster instance.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const _spfxTabster = (window as any).__tabsterInstance;
    
    if (_spfxTabster && !_spfxTabster.attrHandlers) {
        _spfxTabster.attrHandlers = new Map();
    }

    return  (    
        <IdPrefixProvider value={idPrefix}>
            <FluentProvider 
                ref={rootRef}
                className={className}
                onClickCapture={onLinkClick}
                theme={fluentTheme}
                style={{background: 'transparent', colorScheme, zIndex: '10000 !important', ...style}}
            >
                <PortalCompatProvider>
                    <OpenLinkContext.Provider value={openLink ?? outerOpenLink}>
                        {props.children}
                    </OpenLinkContext.Provider>
                </PortalCompatProvider> 
            </FluentProvider>
        </IdPrefixProvider>
    ) 
}