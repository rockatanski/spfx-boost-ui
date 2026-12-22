import { SpFilePickerValue } from '../components/SpFilePicker/SpFilePicker.types'

export const normalizeSpFileUrl = (url?: string) => {
    try {
        return decodeURIComponent(url ?? '').toLowerCase()
    } catch {
        return (url ?? '').toLowerCase()
    }
}

/**
 * Fallback when the file can not be resolved (deleted, no access): name from the url
 */
export const getSpFileFromUrl = (url: string): SpFilePickerValue => {
    let path = url
    try { path = decodeURIComponent(url) } catch { /* keep encoded url */ }

    const name = path.split(/[?#]/)[0].split('/').filter(Boolean).pop() ?? url

    return { name, url, serverRelativeUrl: undefined, webUrl: undefined }
}

/**
 * "Website › Library › Folder › Subfolder"
 */
export const getSpFilePickerLocation = (file?: SpFilePickerValue): string =>
    getSpFilePickerLocationLinks(file).map(item => item.title).join(' › ')

/**
 * Parts of the location with their urls (web, library, folders)
 */
export const getSpFilePickerLocationLinks = (file?: SpFilePickerValue): { title: string; url?: string }[] => {
    if (!file) return []

    const folders = file.folderPath ?? []

    return [
        { title: file.webTitle, url: file.webUrl },
        { title: file.libraryTitle, url: file.libraryUrl },
        ...folders.map((folder, index) => ({
            title: folder,
            url: file.libraryUrl ? `${file.libraryUrl}/${folders.slice(0, index + 1).join('/')}` : undefined,
        })),
    ].filter(item => !!item.title)
}

/**
 * Opens the file in the browser (Office files in Office Online, others in the SharePoint viewer)
 */
export const getSpFileViewerUrl = (url: string): string => `${url}${url.includes('?') ? '&' : '?'}web=1`

