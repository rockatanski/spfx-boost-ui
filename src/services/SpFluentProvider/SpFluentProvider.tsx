import React from 'react'

import { FluentProvider, IdPrefixProvider, webLightTheme, webDarkTheme } from '@fluentui/react-components'
import { PortalCompatProvider } from '@fluentui/react-portal-compat'

import { SpFluentProviderProps } from './SpFluentProvider.types'

export const SpFluentProvider: React.FC<SpFluentProviderProps> = (props) => {
    const {id, isDarkTheme, theme, style} = props
  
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
                theme={theme ?? (isDarkTheme ? webDarkTheme : webLightTheme)} 
                style={{background: 'transparent', zIndex: '10000 !important', ...style}}
            >
                <PortalCompatProvider>
                    {props.children}
                </PortalCompatProvider> 
            </FluentProvider>
        </IdPrefixProvider>
    ) 
}