import { getBrowserLanguage } from './getBrowserLanguage'

/**
 * Language for formatting numbers, dates and currencies on a SharePoint page:
 * the regional settings of the site (`_spPageContextInfo.currentCultureName`), then the language of the site,
 * then the `lang` attribute of the page, then the browser language.
 */
export const getSiteLanguage = (): string => {
  if (typeof window === 'undefined') return getBrowserLanguage()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const info = (window as any)._spPageContextInfo
  const fromSite = info?.currentCultureName || info?.currentUICultureName
  if (typeof fromSite === 'string' && fromSite.length >= 2) return fromSite
  const lang = typeof document !== 'undefined' ? document.documentElement?.lang : ''
  if (lang && lang.length >= 4) return lang
  return getBrowserLanguage()
}
