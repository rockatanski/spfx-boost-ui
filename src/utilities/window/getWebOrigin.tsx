export const getWebOrigin = (webUrl: string): string => {
    const url = new URL(webUrl)
    return url.origin
}