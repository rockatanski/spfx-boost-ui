import * as React from 'react'
import { SpWebContext, useSpComponentContext } from '@/services'

import { graphfi, SPFx as GraphSPFx } from "@pnp/graph"
import "@pnp/graph/sites"
import "@pnp/graph/users"

import { SpSitePickerProps, SpSitePickerItem, SpSitePickerState } from './SpSitePicker.types'

import { UNIQUE_ID } from '../../utils/contants'
import boostUiStrings from 'BoostUiStrings'
import { getSearchedSites } from '@/api/MsGraph/getSearchedSites'
import { getSpTagPickerControlProps, useSpTagPicker } from '../../../SpPickers/utils/useSpTagPicker'

const normalizePath = (path?: string) => (path ?? '').replace(/\/+$/, '').toLowerCase()
const keyOf = (site: SpSitePickerItem) => site[UNIQUE_ID]

/**
 * Current site of the SPFx context
 */
const getCurrentSite = (context: SpWebContext): SpSitePickerItem | undefined => {
  const web = context?.pageContext?.web
  if (!web?.absoluteUrl) return undefined

  return {
    Title: web.title,
    Path: web.absoluteUrl,
    SiteId: context.pageContext.site?.id?.toString(),
    WebId: web.id?.toString(),
    SiteLogo: (web as any).logoUrl || undefined,
    Description: web.description || undefined,
  }
}

/**
 * Unique by path (first entry wins)
 */
const uniqueSites = (sites: SpSitePickerItem[]): SpSitePickerItem[] => {
  const paths = new Set<string>()

  return sites.filter(site => {
    const path = normalizePath(site?.[UNIQUE_ID])
    if (!path || paths.has(path)) return false

    paths.add(path)
    return true
  })
}

/**
 * Create the state required to render SpSitePicker.
 */
export const useSpSitePicker = (props: SpSitePickerProps, ref: React.Ref<HTMLDivElement>): SpSitePickerState => {
  const { context } = useSpComponentContext(props)

  const [suggestions, setSuggestions] = React.useState<SpSitePickerItem[]>()
  const [results, setResults] = React.useState<{ query: string; sites: SpSitePickerItem[] }>()

  const base = useSpTagPicker<SpSitePickerItem>(props, getSpTagPickerControlProps(props, []), ref, {
    keyOf,
    findOption: value => [...(results?.sites ?? []), ...(suggestions ?? [])].find(site => keyOf(site) === value),
    inputLabel: boostUiStrings.SpSitePicker.searchLabel,
  })
  const { open, query, debouncedQuery, selectedOptions } = base

  /**
   * Suggestions when the popup opens the first time: current site + followed sites (without duplicates)
   */
  React.useEffect(() => {
    if (!open || suggestions) return

    const currentSite = getCurrentSite(context)
    const set = (followedSites: SpSitePickerItem[]) => setSuggestions(uniqueSites([...(currentSite ? [currentSite] : []), ...followedSites]))

    graphfi().using(GraphSPFx(context)).me.followedSites()
      .then(favoriteSites => set(favoriteSites?.map(item => ({
        Title: item.displayName,
        Path: item.webUrl,
        SiteId: item.sharepointIds?.siteId,
        WebId: item.sharepointIds?.webId,
        SiteLogo: undefined,
        Description: undefined,
      })) ?? []))
      .catch(err => {
        // followed sites not available (e.g. no Graph permission): only the current site
        console.warn('SpSitePicker: failed to load followed sites', err)
        set([])
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  React.useEffect(() => {
    if (debouncedQuery.length <= 2) return
    let current = true
    getSearchedSites(context, debouncedQuery).then(sites => {
      if (current) setResults({ query: debouncedQuery, sites })
    })
    return () => { current = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery])

  const withoutSelected = (sites?: SpSitePickerItem[]) => sites?.filter(site => {
    const id = normalizePath(keyOf(site))
    return !selectedOptions.some(item => normalizePath(keyOf(item)) === id)
  })

  let options: SpSitePickerItem[] | undefined
  let emptyText = ''
  if (!query) {
    options = withoutSelected(suggestions)
  } else if (query.length <= 2) {
    options = []
    emptyText = boostUiStrings.SpPickers.shortText
  } else {
    options = results && results.query === query ? withoutSelected(results.sites) : undefined
    emptyText = boostUiStrings.SpPickers.noResults.replace('{searchValue}', query)
  }

  return { ...base, options, emptyText }
}
