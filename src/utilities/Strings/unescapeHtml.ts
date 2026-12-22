const HTML_ENTITIES: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'"
}

/**
 * Converts the html entities &amp; &lt; &gt; &quot; &#39; to their characters (same as lodash unescape).
 * The result is plain text: render it as text, never as html.
 */
export const unescapeHtml = (text: string): string => {
    return typeof text === 'string' ?
        text.replace(/&(?:amp|lt|gt|quot|#39);/g, entity => HTML_ENTITIES[entity])
        :
        ''
}
