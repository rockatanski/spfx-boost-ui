import { useSpComponentContext } from '@/services'
import { useEffect, useMemo, useRef, useState } from 'react'

import { SpFilePickerDialogProps, SpFilePickerFolder, SpFilePickerLibrary, SpFilePickerSite, SpFilePickerValue } from '../components/SpFilePicker/SpFilePicker.types'
import { getAcceptedExtensions, isSpFileAccepted } from '../utils/spFilePickerFileTypes'
import { getSpFileLocation, getSpFolderContent, getSpLibraries, getSpSite, getSpSubsites, searchSpSites, toAbsoluteUrl } from '../utils/spFilePickerApi'

export type SpFilePickerLocation = {
    site: SpFilePickerSite;
    library?: SpFilePickerLibrary;
    /** opened folders inside the library (path) */
    folders: SpFilePickerFolder[];
}

type ContentState = {
    loading: boolean;
    error?: string;
    subsites: SpFilePickerSite[];
    libraries: SpFilePickerLibrary[];
    folders: SpFilePickerFolder[];
    files: SpFilePickerValue[];
}

const EMPTY_CONTENT: ContentState = { loading: true, subsites: [], libraries: [], folders: [], files: [] }

export const useSpFilePickerBrowser = (props: SpFilePickerDialogProps) => {
    const spContext = useSpComponentContext(props)
    const context = spContext?.context
    const { open, accept, showNotAccepted = false, defaultValue: initialFile } = props

    const startWebUrl = (props.web ?? spContext?.web?.url ?? context?.pageContext?.web?.absoluteUrl ?? '').replace(/\/+$/, '')

    const [currentSite, setCurrentSite] = useState<SpFilePickerSite>(undefined)
    const [location, setLocation] = useState<SpFilePickerLocation>(undefined)
    const [content, setContent] = useState<ContentState>(EMPTY_CONTENT)
    const [selected, setSelected] = useState<SpFilePickerValue>(undefined)
    const [filter, setFilter] = useState('')

    const [siteSearch, setSiteSearch] = useState('')
    const [sites, setSites] = useState<{ loading: boolean; items: SpFilePickerSite[] }>({ loading: true, items: [] })

    /**
     * On open: start in the start web
     */
    useEffect(() => {
        if (!open || !startWebUrl) return

        setSelected(undefined)
        setFilter('')

        let canceled = false

        const init = async () => {
            const [site, fileLocation] = await Promise.all([
                getSpSite(context, startWebUrl).catch(() => ({ title: startWebUrl, url: startWebUrl } as SpFilePickerSite)),
                // selected file -> open its folder (fallback when the folder does not exist anymore)
                initialFile ? getSpFileLocation(context, initialFile).catch(() => undefined) : Promise.resolve(undefined),
            ])

            if (canceled) return

            setCurrentSite(site)

            if (fileLocation) {
                setLocation({ site: fileLocation.site, library: fileLocation.library, folders: fileLocation.folders })
                if (fileLocation.exact) setSelected(initialFile)
            } else {
                setLocation({ site, folders: [] })
            }
        }

        init()

        return () => { canceled = true }
    }, [open, startWebUrl])

    /**
     * Sites (search, debounced)
     */
    useEffect(() => {
        if (!open || !startWebUrl) return

        let canceled = false
        setSites(prev => ({ ...prev, loading: true }))

        const timeout = setTimeout(() => {
            searchSpSites(context, startWebUrl, siteSearch)
                .then(items => !canceled && setSites({ loading: false, items }))
                .catch(error => {
                    console.error('SpFilePicker: failed to search sites', error)
                    if (!canceled) setSites({ loading: false, items: [] })
                })
        }, siteSearch ? 300 : 0)

        return () => {
            canceled = true
            clearTimeout(timeout)
        }
    }, [open, startWebUrl, siteSearch])

    /**
     * Content of the current location
     */
    const requestRef = useRef(0)

    useEffect(() => {
        if (!open || !location) return

        const request = ++requestRef.current
        const { site, library, folders } = location

        setContent(prev => ({ ...prev, loading: true, error: undefined }))
        setFilter('')

        const load = async (): Promise<Omit<ContentState, 'loading'>> => {
            if (!library) {
                const [subsites, libraries] = await Promise.all([
                    getSpSubsites(context, site.url).catch(() => [] as SpFilePickerSite[]),
                    getSpLibraries(context, site.url),
                ])
                return { subsites, libraries, folders: [], files: [] }
            }

            const folderUrl = folders.length ? folders[folders.length - 1].serverRelativeUrl : library.serverRelativeUrl
            const result = await getSpFolderContent(context, site.url, folderUrl, library.serverRelativeUrl)

            return {
                subsites: [],
                libraries: [],
                folders: result.folders,
                files: result.files.map(file => ({
                    ...file,
                    webUrl: site.url,
                    webTitle: site.title,
                    libraryId: library.id,
                    libraryTitle: library.title,
                    libraryUrl: toAbsoluteUrl(site.url, library.serverRelativeUrl),
                    folderPath: folders.map(folder => folder.name),
                })),
            }
        }

        load()
            .then(result => request === requestRef.current && setContent({ loading: false, ...result }))
            .catch(error => {
                console.error('SpFilePicker: failed to load content', error)
                if (request === requestRef.current) {
                    setContent({ ...EMPTY_CONTENT, loading: false, error: error?.message ?? String(error) })
                }
            })
    }, [open, location])

    /**
     * Navigation
     */
    const openSite = (site: SpFilePickerSite) => setLocation({ site, folders: [] })

    const openLibrary = (library: SpFilePickerLibrary) => setLocation(prev => ({ ...prev, library, folders: [] }))

    const openFolder = (folder: SpFilePickerFolder) => setLocation(prev => ({ ...prev, folders: [...prev.folders, folder] }))

    /** breadcrumb: -1 = site, 0 = library root, n = n-th folder */
    const navigateTo = (level: number) => setLocation(prev =>
        level < 0 ?
            { site: prev.site, folders: [] }
            :
            { ...prev, folders: prev.folders.slice(0, level) }
    )

    /**
     * Visible items (filter + accepted extensions)
     */
    const acceptedExtensions = useMemo(() => getAcceptedExtensions(accept), [JSON.stringify(accept ?? [])])

    const isAccepted = (fileName: string) => isSpFileAccepted(fileName, acceptedExtensions)

    const filterValue = filter.trim().toLowerCase()
    const matches = (text: string) => !filterValue || (text ?? '').toLowerCase().includes(filterValue)

    return {
        currentSite,
        location,
        sites,
        siteSearch,
        setSiteSearch,
        loading: content.loading,
        error: content.error,
        subsites: content.subsites.filter(site => matches(site.title)),
        libraries: content.libraries.filter(library => matches(library.title)),
        folders: content.folders.filter(folder => matches(folder.name)),
        // files that are not allowed are hidden (or shown disabled with showNotAccepted)
        files: content.files.filter(file => matches(file.name) && (showNotAccepted || isAccepted(file.name))),
        acceptedExtensions,
        isAccepted,
        filter,
        setFilter,
        selected,
        setSelected,
        openSite,
        openLibrary,
        openFolder,
        navigateTo,
    }
}
