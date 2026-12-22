// ========== URL attributes ==========
export const URL_ATTRIBUTES = ['href', 'src'];

const SAFE_URL_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:', 'sip:', 'ms-word:', 'ms-excel:', 'ms-powerpoint:', 'ms-visio:', 'ms-project:', 'ms-access:', 'ms-publisher:', 'ms-infopath:', 'ms-spd:', 'onenote:', 'msteams:'];

/**
 * Formatter values are list data: javascript: / vbscript: / data: urls must never reach href / src.
 * Relative urls are allowed, images may use data:image (no svg).
 */
export function isSafeFormatterUrl(attrKey: string, value: unknown): boolean {
  if (typeof value !== 'string') return false;

  // browsers ignore whitespace / control characters inside the protocol
  // eslint-disable-next-line no-control-regex -- the control characters are exactly what is removed here
  const url = value.replace(/[\u0000-\u0020\u007f-\u009f]/g, '');
  const protocol = /^([a-z][a-z0-9+.-]*:)/i.exec(url)?.[1].toLowerCase();

  // relative url
  if (!protocol) return true;

  if (SAFE_URL_PROTOCOLS.includes(protocol)) return true;

  return attrKey === 'src' && /^data:image\/(png|jpe?g|gif|webp|bmp);/i.test(url);
}
