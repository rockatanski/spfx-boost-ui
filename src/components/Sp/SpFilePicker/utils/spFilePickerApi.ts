import { SPFI, SPFx, spfi } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/sites'
import '@pnp/sp/lists'
import '@pnp/sp/folders'
import '@pnp/sp/files'
import '@pnp/sp/search'

import { SpWebContext } from '@/services'

import { SpFilePickerFolder, SpFilePickerLibrary, SpFilePickerSite, SpFilePickerValue } from '../components/SpFilePicker/SpFilePicker.types'

const getSp = (context: SpWebContext, webUrl: string): SPFI => spfi(webUrl).using(SPFx(context))

const trimSlash = (url: string) => (url ?? '').replace(/\/+$/, '')

/**
 * Absolute url of a server relative url (same tenant as the web)
 */
export const toAbsoluteUrl = (webUrl: string, serverRelativeUrl: string): string =>
    new URL(webUrl).origin + serverRelativeUrl

/**
 * Sites and subsites the user has access to (SharePoint search, without personal OneDrive sites and app webs)
 */
export const searchSpSites = async (context: SpWebContext, webUrl: string, searchValue?: string): Promise<SpFilePickerSite[]> => {
    const term = (searchValue ?? '').trim().replace(/["*]/g, '')

    const queryText = [
        term ? `Title:"${term}*"` : '',
        '(contentclass:STS_Site OR contentclass:STS_Web)',
        '-WebTemplate:APP',
        '-WebTemplate:SPSPERS',
    ].filter(Boolean).join(' ')

    const results = await getSp(context, webUrl).search({
        Querytext: queryText,
        SelectProperties: ['Title', 'Path', 'SiteLogo', 'Description', 'WebTemplate'],
        RowLimit: 200,
        TrimDuplicates: false,
    })

    const sites = (results.PrimarySearchResults ?? [])
        .filter((item: any) => item.Path && !String(item.Path).includes('/personal/'))
        .map((item: any): SpFilePickerSite => ({
            title: item.Title || item.Path,
            url: trimSlash(item.Path),
            description: item.Description,
            logo: item.SiteLogo,
        }))

    // unique by url, sorted by title
    const unique = new Map(sites.map(site => [site.url.toLowerCase(), site]))

    return Array.from(unique.values()).sort((a, b) => a.title.localeCompare(b.title))
}

/**
 * Info of a web (title of the current site)
 */
export const getSpSite = async (context: SpWebContext, webUrl: string): Promise<SpFilePickerSite> => {
    const web = await getSp(context, webUrl).web.select('Title', 'Url', 'Description', 'SiteLogoUrl')()

    return {
        title: web.Title,
        url: trimSlash(web.Url),
        description: web.Description,
        logo: (web as any).SiteLogoUrl,
    }
}

/**
 * Direct subsites of a web
 */
export const getSpSubsites = async (context: SpWebContext, webUrl: string): Promise<SpFilePickerSite[]> => {
    const webs = await getSp(context, webUrl).web.webs.select('Title', 'Url', 'Description')()

    return webs
        .map(web => ({ title: web.Title, url: trimSlash(web.Url), description: web.Description }))
        .sort((a, b) => a.title.localeCompare(b.title))
}

/**
 * Visible document libraries of a web
 */
export const getSpLibraries = async (context: SpWebContext, webUrl: string, includeHidden = false): Promise<SpFilePickerLibrary[]> => {
    const lists = await getSp(context, webUrl).web.lists
        .filter(includeHidden ? 'BaseType eq 1' : 'BaseType eq 1 and Hidden eq false and IsCatalog eq false')
        .select('Id', 'Title', 'Description', 'ItemCount', 'RootFolder/ServerRelativeUrl')
        .expand('RootFolder')
        .orderBy('Title')()

    return lists.map((list: any) => ({
        id: list.Id,
        title: list.Title,
        description: list.Description,
        itemCount: list.ItemCount,
        serverRelativeUrl: list.RootFolder?.ServerRelativeUrl,
    }))
}

/**
 * Subfolders and files of a folder
 * @param libraryRootUrl server relative url of the library (hides the "Forms" folder of the library)
 */
export const getSpFolderContent = async (
    context: SpWebContext,
    webUrl: string,
    folderServerRelativeUrl: string,
    libraryRootUrl: string
): Promise<{ folders: SpFilePickerFolder[]; files: Omit<SpFilePickerValue, 'webUrl' | 'libraryId' | 'libraryTitle'>[] }> => {

    const folder = getSp(context, webUrl).web.getFolderByServerRelativePath(folderServerRelativeUrl)

    const [folders, files] = await Promise.all([
        folder.folders.select('Name', 'ServerRelativeUrl', 'ItemCount', 'TimeLastModified')(),
        folder.files.select('Name', 'ServerRelativeUrl', 'Length', 'TimeLastModified', 'UniqueId')(),
    ])

    const formsUrl = `${trimSlash(libraryRootUrl)}/Forms`.toLowerCase()

    return {
        folders: folders
            .filter(item => item.ServerRelativeUrl.toLowerCase() !== formsUrl)
            .map(item => ({
                name: item.Name,
                serverRelativeUrl: item.ServerRelativeUrl,
                itemCount: item.ItemCount,
                modified: item.TimeLastModified,
            }))
            .sort((a, b) => a.name.localeCompare(b.name)),
        files: files
            .map((item: any) => ({
                name: item.Name,
                serverRelativeUrl: item.ServerRelativeUrl,
                url: toAbsoluteUrl(webUrl, item.ServerRelativeUrl),
                uniqueId: item.UniqueId,
                size: Number(item.Length),
                modified: item.TimeLastModified,
            }))
            .sort((a, b) => a.name.localeCompare(b.name)),
    }
}

/**
 * Folder names between the library root and the file
 */
export const getSpFolderPath = (fileServerRelativeUrl: string, libraryRootUrl?: string): string[] => {
    if (!libraryRootUrl) return []

    const relative = decodeURIComponent(fileServerRelativeUrl).slice(trimSlash(libraryRootUrl).length)
    const parts = relative.split('/').filter(Boolean)

    // last part = file name
    return parts.slice(0, -1)
}

/**
 * File info of an absolute file url (web, library, folders), e.g. to display a stored value
 */
export const resolveSpFile = async (context: SpWebContext, fileUrl: string): Promise<SpFilePickerValue> => {
    const url = new URL(fileUrl)
    const serverRelativeUrl = decodeURIComponent(url.pathname)
    const folderUrl = url.origin + serverRelativeUrl.slice(0, serverRelativeUrl.lastIndexOf('/'))

    // web that contains the file
    const currentWebUrl = context?.pageContext?.web?.absoluteUrl ?? url.origin

    const containingWebUrl = await getSp(context, currentWebUrl).site.getWebUrlFromPageUrl(url.origin + serverRelativeUrl)
        .catch(error => {
            console.warn('SpFilePicker: getWebUrlFromPageUrl failed, fallback to folder url', error)
            return folderUrl
        })

    const web = await getSp(context, containingWebUrl || folderUrl).web.select('Title', 'Url')()
    const webUrl = trimSlash(web.Url)

    const [file, libraries] = await Promise.all([
        getSp(context, webUrl).web.getFileByServerRelativePath(serverRelativeUrl)
            .select('Name', 'ServerRelativeUrl', 'Length', 'TimeLastModified', 'UniqueId')(),
        getSpLibraries(context, webUrl, true).catch(() => [] as SpFilePickerLibrary[]),
    ])

    // library = longest root folder that contains the file
    const library = libraries
        .filter(item => serverRelativeUrl.toLowerCase().startsWith(trimSlash(item.serverRelativeUrl).toLowerCase() + '/'))
        .sort((a, b) => b.serverRelativeUrl.length - a.serverRelativeUrl.length)[0]

    return {
        name: file.Name,
        url: toAbsoluteUrl(webUrl, file.ServerRelativeUrl),
        serverRelativeUrl: file.ServerRelativeUrl,
        uniqueId: (file as any).UniqueId,
        size: Number(file.Length),
        modified: file.TimeLastModified,
        webUrl,
        webTitle: web.Title,
        libraryId: library?.id,
        libraryTitle: library?.title,
        libraryUrl: library ? toAbsoluteUrl(webUrl, library.serverRelativeUrl) : undefined,
        folderPath: getSpFolderPath(file.ServerRelativeUrl, library?.serverRelativeUrl),
    }
}

/**
 * Location of a selected file to open the dialog in its folder.
 * Folder deleted -> library root, library not found -> site of the file, site not accessible -> undefined
 * @returns exact = folder of the file exists
 */
export const getSpFileLocation = async (
    context: SpWebContext,
    file: SpFilePickerValue
): Promise<{ site: SpFilePickerSite; library?: SpFilePickerLibrary; folders: SpFilePickerFolder[]; exact: boolean } | undefined> => {
    if (!file?.webUrl) return undefined

    const site = await getSpSite(context, file.webUrl).catch(() => undefined as SpFilePickerSite)
    if (!site) return undefined

    const libraries = await getSpLibraries(context, site.url, true).catch(() => [] as SpFilePickerLibrary[])

    const libraryPath = file.libraryUrl ? decodeURIComponent(new URL(file.libraryUrl).pathname).toLowerCase() : undefined
    const library = libraries.find(item => !!file.libraryId && item.id === file.libraryId) ??
        libraries.find(item => !!libraryPath && trimSlash(item.serverRelativeUrl).toLowerCase() === trimSlash(libraryPath))

    if (!library) return { site, folders: [], exact: false }

    let folderUrl = trimSlash(library.serverRelativeUrl)
    const folders: SpFilePickerFolder[] = (file.folderPath ?? []).map(name => {
        folderUrl = `${folderUrl}/${name}`
        return { name, serverRelativeUrl: folderUrl }
    })

    if (folders.length) {
        const exists = await getSp(context, site.url).web.getFolderByServerRelativePath(folderUrl).select('Exists')()
            .then(folder => !!folder.Exists)
            .catch(() => false)

        if (!exists) return { site, library, folders: [], exact: false }
    }

    return { site, library, folders, exact: true }
}
