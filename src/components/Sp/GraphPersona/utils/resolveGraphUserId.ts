import { GraphFI } from '@pnp/graph'
import '@pnp/graph/users'

/** resolved Graph object ids (lower case input -> id), parallel calls for the same user are combined */
const resolvedIds = new Map<string, Promise<string | undefined>>()

const escapeODataString = (value: string) => value.replace(/'/g, "''")

const findIdByFilter = async (graph: GraphFI, filter: string): Promise<string | undefined> => {
    try {
        const users = await graph.users.filter(filter).select('id').top(1)()
        return users?.[0]?.id
    } catch {
        return undefined
    }
}

/**
 * Graph object id of a user.
 *
 * /users/{id} only accepts the object id or the userPrincipalName. SharePoint person fields (formatter, lists)
 * deliver the e-mail address, which differs from the UPN in many tenants (aliases, other domains)
 * -> fallback: search by mail and proxy addresses.
 *
 * @returns object id or undefined (user not found / no access)
 */
export const resolveGraphUserId = (graph: GraphFI, userId: string): Promise<string | undefined> => {
    if (!userId) return Promise.resolve(undefined)

    const key = userId.toLowerCase()
    const cached = resolvedIds.get(key)
    if (cached) return cached

    const promise = (async () => {
        try {
            const user = await graph.users.getById(userId).select('id')()
            if (user?.id) return user.id
        } catch {
            // no object id / UPN -> search by e-mail below
        }

        if (!userId.includes('@')) return undefined

        const address = escapeODataString(userId)

        return await findIdByFilter(graph, `mail eq '${address}'`) ??
            await findIdByFilter(graph, `proxyAddresses/any(p:p eq 'smtp:${address}')`)
    })()

    resolvedIds.set(key, promise)

    // not found: the next call tries again (e.g. temporary error)
    promise.then(id => {
        if (!id) resolvedIds.delete(key)
    })

    return promise
}
