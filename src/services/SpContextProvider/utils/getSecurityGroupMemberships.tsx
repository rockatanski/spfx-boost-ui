// Cache duration in minutes
const CACHE_DURATION_MINUTES = 30
const cacheDurationMs = CACHE_DURATION_MINUTES * 60 * 1000

const CACHE_KEY = 'securityGroups_'
let groupMembershipsCache: { data: any[]; timestamp: number } | null = null

export const getSecurityGroupMemberships = async (sp: any, web: string, userIsExternal: boolean, isSiteAdmin: boolean): Promise<any[]> => {
    const now = Date.now()

    // Check cache
    if (groupMembershipsCache && (now - groupMembershipsCache.timestamp) < cacheDurationMs) {
        return groupMembershipsCache.data
    }

    // Check sessionStorage
    try {

        const cached = sessionStorage.getItem(`${CACHE_KEY}_${web}`)

        if (cached) {
            const parsed = JSON.parse(cached)
            if ((now - parsed.timestamp) < cacheDurationMs) {
                groupMembershipsCache = parsed
                return parsed.data
            }
        }
    } catch { /* ignore */ }

    // Fetch security group memberships
    const groupArray: any[] = []

    try {
        const securityUser = await sp.web.siteUsers.filter(
            "(Title eq 'Global Administrator') or (Title eq 'Everyone') or (Title eq 'Everyone except external users')"
        )()

        const [batchedWeb, execute] = sp.web.batched()

        for (const user of securityUser) {
            if (
                (isSiteAdmin && user.Title === "Global Administrator") ||
                (userIsExternal && user.Title === "Everyone") ||
                (!userIsExternal && user.Title === "Everyone except external users")
            ) {
                batchedWeb.getUserById(user.Id).groups().then(groups => {
                    if (groups.length) {
                        groupArray.push(...groups)
                    }
                })
            }
        }
        await execute()
    } catch (_error) {
        //Ignore errors
    }

    // Save to the cache
    const cacheEntry = { data: groupArray, timestamp: now }

    groupMembershipsCache = cacheEntry

    try {
        sessionStorage.setItem(`${CACHE_KEY}_${web}`, JSON.stringify(cacheEntry))
    } catch { /* ignore */ }

    return groupArray
}
