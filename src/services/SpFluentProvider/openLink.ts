import * as React from 'react'

export type OpenLinkFunction = (url: string) => void

const openLinkInBrowser: OpenLinkFunction = (url) => {
  if (/^(mailto|tel|sip):/i.test(url)) {
    window.location.href = url
  } else {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}

export const OpenLinkContext = React.createContext<OpenLinkFunction | undefined>(undefined)

/** Opens a link with `openLink` of the SpFluentProvider around it, without one in a new browser tab. */
export const useOpenLink = (): OpenLinkFunction => React.useContext(OpenLinkContext) ?? openLinkInBrowser

/**
 * Click handler (capture phase) that hands the links below the provider to `openLink`.
 * React events also reach it from popups and dialogs, although they are rendered in a portal.
 */
export const createLinkClickHandler = (openLink: OpenLinkFunction) => (ev: React.MouseEvent<HTMLElement>): void => {
  const link = (ev.target as Element).closest?.<HTMLAnchorElement>('a[href]')
  if (!link || link.hasAttribute('download') || link.getAttribute('aria-disabled') === 'true') return
  // links in a text that is being edited, the editor opens them itself
  if (link.isContentEditable) return
  // no real targets: "#section", "javascript:", "blob:"
  if (link.getAttribute('href').startsWith('#') || !/^(https?|mailto|tel|sip):/i.test(link.href)) return

  ev.preventDefault()
  openLink(link.href)
}
