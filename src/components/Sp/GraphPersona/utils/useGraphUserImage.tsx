import React from 'react'

import { graphfi, SPFx } from "@pnp/graph"
import "@pnp/graph/users"
import "@pnp/graph/photos"

import { readFileAsync } from "@/utilities"
import { SpWebContext, useSpComponentContext } from '@/services'

import { resolveGraphUserId } from './resolveGraphUserId'

type UseGraphUserImageProps = {
    userId?: string;
    /** SPFx context. @default context of the SpContextProvider */
    context?: SpWebContext;
    /**
     * The time in milliseconds to cache the image
     * @default 86400000 (1 day)
     */
    cacheTime?: number;
    /**
     * Size of the photo (Graph photo sizes: 48x48, 64x64, 96x96, 120x120, 240x240, 360x360, ...)
     * @default '96x96'
     */
    size?: string;
}

const DB_NAME = 'sp-users-image-db'
const DB_VERSION = 2
const STORE_NAME = 'users'
const DEFAULT_CACHE_TIME = 86400000

type CachedImage = {
    /** expiration (ms) */
    timeCached: number;
    /** empty = user has no photo */
    image: ArrayBuffer;
}

/* ------------------------------------------------------------------------------------------------ */
/* IndexedDB (one shared connection)                                                                */
/* ------------------------------------------------------------------------------------------------ */

let dbPromise: Promise<IDBDatabase | undefined> | undefined

const openDb = (): Promise<IDBDatabase | undefined> => {
    if (!dbPromise) {
        dbPromise = new Promise(resolve => {
            if (typeof indexedDB === 'undefined') return resolve(undefined)

            const request = indexedDB.open(DB_NAME, DB_VERSION)

            request.onupgradeneeded = () => {
                const db = request.result
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME)
                }
            }

            request.onsuccess = () => {
                const db = request.result
                // another tab upgrades the database -> reopen next time
                db.onversionchange = () => {
                    db.close()
                    dbPromise = undefined
                }
                resolve(db)
            }

            // no cache (e.g. private mode): images are loaded from Graph
            request.onerror = () => {
                console.warn('useGraphUserImage: IndexedDB not available', request.error)
                resolve(undefined)
            }
            request.onblocked = () => resolve(undefined)
        })
    }

    return dbPromise
}

const readCache = async (key: string): Promise<CachedImage | undefined> => {
    const db = await openDb()
    if (!db) return undefined

    return new Promise(resolve => {
        try {
            const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(key)
            request.onsuccess = () => resolve(request.result)
            request.onerror = () => resolve(undefined)
        } catch {
            resolve(undefined)
        }
    })
}

const writeCache = async (key: string, value: CachedImage): Promise<void> => {
    const db = await openDb()
    if (!db) return

    try {
        db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(value, key)
    } catch (error) {
        console.warn('useGraphUserImage: failed to cache image', error)
    }
}

/* ------------------------------------------------------------------------------------------------ */
/* Image urls (memory cache, one request and one object url per user + size)                        */
/* ------------------------------------------------------------------------------------------------ */

const imageUrls = new Map<string, Promise<string | undefined>>()

const toObjectUrl = (image: ArrayBuffer): string | undefined =>
    image && image.byteLength > 0 ?
        URL.createObjectURL(new Blob([image], { type: 'image/jpeg' }))
        :
        undefined

const loadPhoto = async (context: SpWebContext, userId: string, size: string): Promise<ArrayBuffer> => {
    const graph = graphfi().using(SPFx(context as any))
    // e-mail of SharePoint person fields -> object id (UPN can differ from the e-mail)
    const graphUserId = await resolveGraphUserId(graph, userId)
    if (!graphUserId) throw new Error(`useGraphUserImage: user not found (${userId})`)

    const user = graph.users.getById(graphUserId)

    let blob: Blob

    try {
        // small photo for avatars
        blob = await user.photos.getBySize(size).getBlob()
    } catch {
        // size not available (small original photo) -> original photo
        blob = await user.photo.getBlob()
    }

    return readFileAsync(blob)
}

/**
 * Object url of the photo of a user (undefined = no photo):
 * memory -> IndexedDB -> Graph; parallel requests for the same user are combined
 */
export const getGraphUserImageUrl = (
    context: SpWebContext,
    userId: string,
    size: string = '96x96',
    cacheTime: number = DEFAULT_CACHE_TIME
): Promise<string | undefined> => {
    const key = `${userId.toLowerCase()}|${size}`

    const cached = imageUrls.get(key)
    if (cached) return cached

    const promise = (async () => {
        const entry = await readCache(key)

        if (entry && entry.timeCached > Date.now()) {
            return toObjectUrl(entry.image)
        }

        let image: ArrayBuffer

        try {
            image = await loadPhoto(context, userId, size)
        } catch {
            // no photo (404) / no access: remember it, the persona shows the initials
            image = new ArrayBuffer(0)
        }

        writeCache(key, { timeCached: Date.now() + cacheTime, image })

        return toObjectUrl(image)
    })()

    imageUrls.set(key, promise)

    // failed completely -> next call tries again
    promise.catch(() => imageUrls.delete(key))

    return promise
}

/* ------------------------------------------------------------------------------------------------ */
/* Hook                                                                                             */
/* ------------------------------------------------------------------------------------------------ */

/**
 * Photo of a user (Graph) as image url, cached in memory and IndexedDB
 * @returns image url or undefined (loading / no photo)
 */
export const useGraphUserImage = (props: UseGraphUserImageProps) => {
    const { userId, cacheTime = DEFAULT_CACHE_TIME, size = '96x96' } = props

    const { context } = useSpComponentContext({ context: props.context })

    const [imageUrl, setImageUrl] = React.useState<string | undefined>(undefined)

    React.useEffect(() => {
        // other user: do not show the photo of the previous user
        setImageUrl(undefined)

        if (!userId || !context) return

        let canceled = false

        getGraphUserImageUrl(context, userId, size, cacheTime)
            .then(url => {
                if (!canceled) setImageUrl(url)
            })
            .catch(() => {
                if (!canceled) setImageUrl(undefined)
            })

        return () => { canceled = true }
    }, [userId?.toLowerCase(), size, cacheTime, context])

    return userId ? imageUrl : undefined
}
