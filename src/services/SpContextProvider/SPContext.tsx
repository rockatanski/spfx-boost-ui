import React, { createContext, useContext } from 'react'

import { SPContextProps, SPContextValue, SPWebData } from './SPContext.types'
import { useExtendedSpContext } from './useExtendedSpContext'

export const SPContext = createContext<SPContextValue>(null)

export const useSPContext = (): SPContextValue => useContext<SPContextValue>(SPContext)

export const SpContextProvider: React.FC<SPContextProps> = ({ context, web, fallback, children, getUserGroups, getJoinedTeamsIds, showFallback}) => {
    const webData: Partial<SPWebData> = useExtendedSpContext({context, web, getUserGroups, getJoinedTeamsIds})

    const loading = web ? !webData : false
  
    return (
        <SPContext.Provider value={ loading ? {loading} : {loading, context, web: {url: web, ...webData}}}>
          {(showFallback || loading) && fallback ? 
            fallback
            :
            children
          }
        </SPContext.Provider >
    )
}

