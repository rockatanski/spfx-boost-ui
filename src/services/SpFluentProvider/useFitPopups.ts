import * as React from 'react'

/** Popups placed by Fluent UI positioning. Tooltips are small and would let the page jump. */
const POPUP_SELECTOR = '[data-popper-placement]:not([role="tooltip"])'
const DIALOG_SELECTOR = '.fui-DialogSurface'

/** A list that got squeezed to the free space is given up to this height */
const COMFORTABLE_HEIGHT = 320
/** Room for a dialog, its own height depends on the window */
const DIALOG_HEIGHT = 600
const TARGET_HEIGHT = 40
const GAP = 8

/** Height the document needs so that the popup is visible, 0 when it already is. */
const getNeededHeight = (popup: HTMLElement): number => {
  const rect = popup.getBoundingClientRect()

  const hidden = Math.max(0, Math.min(popup.scrollHeight, COMFORTABLE_HEIGHT) - popup.clientHeight)
  const height = rect.height + hidden
  const isAbove = popup.getAttribute('data-popper-placement').startsWith('top')

  // above its field and complete
  if (isAbove && rect.top >= 0 && hidden === 0) return 0
  // above its field and cut off: make enough room below the field, the popup then moves there
  const top = isAbove ? rect.bottom + TARGET_HEIGHT : rect.top
  return Math.ceil(window.scrollY + Math.max(0, top) + height + GAP)
}

/**
 * Makes the element high enough for the open popups, as long as they are open.
 *
 * A host like Microsoft 365 Copilot shows the component in an iframe that is as high as its content. Popups
 * float above the content and do not count, so a calendar would be cut off at the end of the iframe.
 */
export const useFitPopups = (ref: React.RefObject<HTMLElement>, enabled: boolean): void => {
  React.useEffect(() => {
    const element = ref.current
    if (!enabled || !element) return undefined

    const { minHeight: originalMinHeight } = element.style
    let reserved = 0
    let frame = 0

    const update = (): void => {
      frame = 0
      const popups = Array.from(document.querySelectorAll<HTMLElement>(POPUP_SELECTOR))
        // a closed Combobox keeps its hidden list in the DOM
        .filter((popup) => popup.offsetHeight > 0)
      const hasDialog = !!document.querySelector(DIALOG_SELECTOR)

      if (popups.length === 0 && !hasDialog) {
        if (reserved) element.style.minHeight = originalMinHeight
        reserved = 0
        return
      }

      const needed = Math.max(hasDialog ? DIALOG_HEIGHT : 0, ...popups.map(getNeededHeight))
      const pageHeight = window.scrollY + element.getBoundingClientRect().bottom
      // only grows while something is open, otherwise popup and page would push each other back and forth
      if (needed <= Math.max(reserved, pageHeight)) return

      reserved = needed
      element.style.minHeight = `${needed - (window.scrollY + element.getBoundingClientRect().top)}px`
    }

    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new MutationObserver(schedule)
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-popper-placement', 'style', 'class'],
    })
    window.addEventListener('resize', schedule)
    schedule()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      if (reserved) element.style.minHeight = originalMinHeight
    }
  }, [enabled, ref])
}
