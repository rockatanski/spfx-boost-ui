import { createContext, useContext } from 'react'
import { SpListItemCommentsContextValue } from '../components/SpListItemComments/SpListItemComments.types'

export const SpListItemCommentsContext = createContext<SpListItemCommentsContextValue>(null)

export const useSpListItemCommentsContext = () => useContext<SpListItemCommentsContextValue>(SpListItemCommentsContext)

export const SpListItemCommentsProvider = SpListItemCommentsContext.Provider
